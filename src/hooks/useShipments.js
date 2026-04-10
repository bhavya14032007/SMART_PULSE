import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

export function useShipments() {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // We listen to the "shipments" collection
    const q = query(collection(db, 'shipments'));
    
    // onSnapshot is the magic function that triggers instantly whenever Firestore changes!
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setShipments(docs);
      setLoading(false);
    }, (err) => {
      console.error("Firebase Snapshot Error:", err);
      setError(err);
      setLoading(false);
    });

    // Cleanup listener on unmount
    return () => unsubscribe();
  }, []);

  return { shipments, loading, error };
}
