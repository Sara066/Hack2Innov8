// src/hooks/useDoctors.js
import { useState, useEffect } from 'react'; // MISSING IMPORT FIXED
import { db } from '../lib/firebase'; 
import { collection, query, where, onSnapshot } from 'firebase/firestore';

export const useDoctors = (specialty, genderPreference = 'all') => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Debugging logs to help you see the data flow
    console.log("🔍 Hook searching for specialty:", specialty);
    console.log("🚻 Hook searching for gender:", genderPreference);

    // 1. Logic Check: Skip query if data is missing or it's an emergency
    if (!specialty || specialty === "EMERGENCY") {
      setDoctors([]);
      return;
    }

    setLoading(true);

    // 2. Build the Query
    // We only filter by specialty in Firestore to avoid complex index requirements
    let q = query(
      collection(db, "doctors"), 
      where("specialty", "==", specialty)
    );

    // 3. Real-time Connection
    const unsubscribe = onSnapshot(q, (snapshot) => {
      let results = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      // 4. Client-side Gender Filter (Simpler and avoids Firebase Index errors)
      if (genderPreference !== 'all') {
        results = results.filter(doc => doc.gender === genderPreference);
      }

      setDoctors(results);
      setLoading(false);
    }, (error) => {
      console.error("Firestore Query Error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [specialty, genderPreference]); 

  return { doctors, loading };
};