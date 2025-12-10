// src/services/database.js
import { 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc, 
  query, 
  where,
  orderBy 
} from "firebase/firestore";
import { db } from './firebaseConfig';

// Get user's gym data
export const getUserData = async (userId) => {
  try {
    const visitsRef = collection(db, 'visits');
    const q = query(visitsRef, where('userId', '==', userId), orderBy('timestamp', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const visits = [];
    let totalHours = 0;
    
    querySnapshot.forEach((doc) => {
      const visit = { id: doc.id, ...doc.data() };
      visits.push(visit);
      totalHours += parseFloat(visit.duration);
    });
    
    return { visits, totalHours };
  } catch (error) {
    console.error("Error getting user data:", error);
    return { visits: [], totalHours: 0 };
  }
};

// Add gym visit
export const addVisit = async (userId, date, duration) => {
  try {
    const visit = {
      userId,
      date,
      duration: parseFloat(duration),
      timestamp: new Date().toISOString(),
    };
    
    const docRef = await addDoc(collection(db, 'visits'), visit);
    return { id: docRef.id, ...visit };
  } catch (error) {
    console.error("Error adding visit:", error);
    throw error;
  }
};

// Get all users leaderboard data
export const getLeaderboardData = async () => {
  try {
    const users = [
      { id: 1, name: 'Alex' },
      { id: 2, name: 'Jordan' },
      { id: 3, name: 'Casey' },
    ];
    
    const leaderboardData = await Promise.all(
      users.map(async (user) => {
        const data = await getUserData(user.id);
        return {
          name: user.name,
          hours: data.totalHours,
          visits: data.visits.length,
        };
      })
    );
    
    return leaderboardData.sort((a, b) => b.hours - a.hours);
  } catch (error) {
    console.error("Error getting leaderboard:", error);
    return [];
  }
};

// Delete visit
export const deleteVisit = async (visitId) => {
  try {
    await deleteDoc(doc(db, 'visits', visitId));
  } catch (error) {
    console.error("Error deleting visit:", error);
    throw error;
  }
};