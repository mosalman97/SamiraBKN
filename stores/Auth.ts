import { create } from "zustand";
import firebase from "firebase/compat/app";
import "firebase/compat/firestore";
import "firebase/compat/auth";
import {
  ref,
  uploadBytes,
  getStorage,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage";

type AuthState = {
  uid: any;
  user: any;
  authLoading: boolean;
  bookingDetails: [];
};

type AuthActions = {
  checkIfLogged: (setUnsubscribe: (unsubscribe: () => void) => void) => void;
  signinWithEmail: (email: string, password: string, router: any) => void;
  updatePayment: (route: any, uri: any, docId: any) => void;
  signOut: (route: any) => void;
  getBookingData: () => void;
  updateBooking: (
    downloadurl: any,
    date: any,
    time: any,
    title?: any,
    route?: any
  ) => void;
};

const useAuthStore = create<AuthState & AuthActions>((set, _get) => ({
  uid: null,
  user: null,
  authLoading: true,
  bookingDetails: [],
  checkIfLogged: (setUnsubscribe) => {
    const unsubscribe = firebase.auth().onAuthStateChanged(async (user) => {
      if (user) {
        const currentUser = user;
        const uid = currentUser?.uid;
        firebase
          .firestore()
          .collection("users")
          .doc(uid)
          .get()
          .then((snap) => {
            if (!snap.data()) {
              let email = currentUser?.email ? currentUser?.email : "";
              let username = email?.split("@")?.[0] || email;
              let newUser = {
                uid: uid,
                email,
                usertype: "user",
                username,
                status: "active",
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
              };
              firebase
                .firestore()
                .collection("users")
                .doc(currentUser?.uid)
                .set(newUser)
                .then(() => {
                  set({
                    user: snap.data(),
                    uid: currentUser?.uid,
                    authLoading: false,
                  });
                });
            } else {
              set({ user: user, uid: user.uid, authLoading: false });
            }
          });
      } else {
        console.log("No user is signed in.");
        set({ user: null, uid: null, authLoading: false });
      }
    });
    setUnsubscribe(unsubscribe);
  },
  signinWithEmail(email, password, router) {
    set({ authLoading: true });
    firebase
      .auth()
      .signInWithEmailAndPassword(email, password)
      .then((userCredential) => {
        console.log("User signed in successfully!!");
        const user = userCredential.user;
        set({ user: user, uid: user?.uid, authLoading: false });
        router.replace("/root/tabs/home");
      })
      .catch((error) => {
        console.error("Sign-in error:", error);
        set({ authLoading: false }); // Ensure loading is false on error
      });
  },
  signOut(router) {
    firebase
      .auth()
      .signOut()
      .then(() => {
        set({ user: null, uid: null, authLoading: false });
        router.replace("/auth/sign-in");
      });
  },
  updateBooking(downloadurl: any, date, time, title, route) {
    const uid = useAuthStore.getState()?.uid;
    const StartDate = date[0].start;
    const Enddate = date[0].end;
    const docRef = firebase
      .firestore()
      .collection("users")
      .doc(uid)
      .collection("deals")
      .doc();

    const bookingData: any = {
      downloadurl,
      uid: uid,
      programName: title,
      time: time,
      dealId: docRef.id,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    };
    if (StartDate) {
      bookingData.startDate = StartDate;
    }
    if (Enddate) {
      bookingData.endDate = Enddate;
    }

    docRef
      .set(bookingData)
      .then((reponse) => {
        console.log(reponse, "++");
        console.log("Update the booking data into firebase");
        route.push(
          `/root/revieworder?title=${title}&startDate=${StartDate}&endDate=${Enddate}&time=${time}&dealdocid=${docRef.id}`
        );
      })
      .catch(() => {
        console.log("error while store data in firebase");
      });
  },
  getBookingData() {
    firebase
      .firestore()
      .collectionGroup("deals") // Fetches all documents in all "adbooking" subcollections
      .get()
      .then((response) => {
        if (response.docs) {
          const bookingData = response.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));

          set({
            bookingDetails: bookingData,
          });
        }
      })
      .catch((error) => {
        console.error("Error fetching adbookings: ", error);
      });
  },
  updatePayment: async (route, uri, docId) => {
    const user = useAuthStore.getState()?.user;
    try {
      const filename = uri.split("/").pop();
      const storageRef = ref(getStorage(), `deal-payments/${filename}`);
      const response = await fetch(uri);
      const blob = await response.blob();
      const snapshot = await uploadBytes(storageRef, blob);
      console.log("Uploaded image!");
      const downloadURL = await getDownloadURL(snapshot.ref);
      const docRef = firebase
        .firestore()
        .collection("users")
        .doc(user.uid)
        .collection("deals")
        .doc(docId);
      docRef
        .set(
          {
            paymentPhotoUrl: downloadURL,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
          },
          { merge: true }
        )
        .then((response) => {
          console.log("payment photo updated");
          route.push("/root/ordersuccess");
        });
    } catch (error) {
      console.error("Error uploading image: ", error);
    }
  },
}));

export default useAuthStore;
