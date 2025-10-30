// Test Admin Login Script
// Run this with: node test-admin-login.js

const { initializeApp } = require('firebase/app');
const { getAuth, signInWithEmailAndPassword, signOut } = require('firebase/auth');

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyD5a3wyNDYee6o1a6vLxMcFYt-Gdw5Kp8Q",
  authDomain: "shopease-cea52.firebaseapp.com",
  projectId: "shopease-cea52",
  storageBucket: "shopease-cea52.firebasestorage.app",
  messagingSenderId: "122932901549",
  appId: "1:122932901549:web:18b35f9a73be677584f824"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const testAdminLogin = async () => {
  try {
    const adminEmail = 'admin@shopease.com';
    const adminPassword = 'admin123';

    console.log('🧪 Testing admin login...');
    console.log('Email:', adminEmail);
    console.log('Password:', adminPassword);

    // Try to sign in
    const userCredential = await signInWithEmailAndPassword(auth, adminEmail, adminPassword);
    const user = userCredential.user;
    
    console.log('✅ Admin login successful!');
    console.log('User ID:', user.uid);
    console.log('Email:', user.email);
    console.log('Email Verified:', user.emailVerified);
    
    // Check if email matches admin
    if (user.email?.toLowerCase() === 'admin@shopease.com') {
      console.log('✅ Email matches admin@shopease.com');
      console.log('🎯 Should redirect to admin dashboard');
      console.log('✅ Admin login test PASSED!');
    } else {
      console.log('❌ Email does not match admin@shopease.com');
      console.log('Actual email:', user.email);
    }
    
    // Sign out
    await signOut(auth);
    console.log('✅ Signed out successfully');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Admin login test FAILED:', error.message);
    console.error('Error code:', error.code);
    
    if (error.code === 'auth/user-not-found') {
      console.log('❌ Admin user not found. Please create the admin account first.');
    } else if (error.code === 'auth/wrong-password') {
      console.log('❌ Wrong password for admin account.');
    } else if (error.code === 'auth/invalid-email') {
      console.log('❌ Invalid email format');
    } else if (error.code === 'auth/too-many-requests') {
      console.log('❌ Too many failed login attempts. Please try again later.');
    }
    
    process.exit(1);
  }
};

testAdminLogin();
