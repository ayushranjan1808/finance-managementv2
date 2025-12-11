/**
 * Complete MongoDB Atlas Integration Test
 * Tests database connection, user registration, login, and CRUD operations
 */

require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI;
const testEmail = `test-${Date.now()}@example.com`;
const testPassword = 'Test123!';

// Test utilities
const colors = {
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    reset: '\x1b[0m'
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

// User Schema (simplified for testing)
const UserSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    currency: { type: String, default: 'USD' },
    role: { type: String, enum: ['admin', 'user'], default: 'user' },
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);

// Transaction Schema
const TransactionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    type: { type: String, enum: ['income', 'expense'] },
    category: String,
    amount: Number,
    description: String,
    date: { type: Date, default: Date.now },
    createdAt: { type: Date, default: Date.now }
});

const Transaction = mongoose.models.Transaction || mongoose.model('Transaction', TransactionSchema);

async function runTests() {
    let userId = null;
    let transactionId = null;

    try {
        // Test 1: Database Connection
        log('\n📡 Test 1: Connecting to MongoDB Atlas...', 'blue');
        await mongoose.connect(MONGODB_URI);
        log('✅ Connected successfully!', 'green');
        log(`   Host: ${mongoose.connection.host}`, 'yellow');

        // Test 2: User Registration
        log('\n👤 Test 2: Creating test user...', 'blue');
        const hashedPassword = await bcrypt.hash(testPassword, 10);
        const newUser = await User.create({
            name: 'Test User',
            email: testEmail,
            password: hashedPassword,
            currency: 'INR'
        });
        userId = newUser._id;
        log('✅ User created successfully!', 'green');
        log(`   User ID: ${userId}`, 'yellow');
        log(`   Email: ${testEmail}`, 'yellow');
        log(`   Role: ${newUser.role}`, 'yellow');

        // Test 3: User Login (Password Verification)
        log('\n🔐 Test 3: Verifying password...', 'blue');
        const user = await User.findOne({ email: testEmail });
        const isPasswordValid = await bcrypt.compare(testPassword, user.password);
        if (!isPasswordValid) throw new Error('Password verification failed');
        log('✅ Password verified successfully!', 'green');

        // Test 4: User Query
        log('\n🔍 Test 4: Querying user data...', 'blue');
        const queriedUser = await User.findById(userId).select('-password');
        log('✅ User data retrieved!', 'green');
        log(`   Name: ${queriedUser.name}`, 'yellow');
        log(`   Currency: ${queriedUser.currency}`, 'yellow');

        // Test 5: Create Transaction
        log('\n💰 Test 5: Creating transaction...', 'blue');
        const transaction = await Transaction.create({
            userId: userId,
            type: 'expense',
            category: 'Food',
            amount: 500,
            description: 'Test transaction',
            date: new Date()
        });
        transactionId = transaction._id;
        log('✅ Transaction created!', 'green');
        log(`   Transaction ID: ${transactionId}`, 'yellow');
        log(`   Amount: ₹${transaction.amount}`, 'yellow');

        // Test 6: Query Transactions
        log('\n📊 Test 6: Querying user transactions...', 'blue');
        const transactions = await Transaction.find({ userId }).sort({ date: -1 });
        log(`✅ Found ${transactions.length} transaction(s)!`, 'green');

        // Test 7: Update Transaction
        log('\n✏️  Test 7: Updating transaction...', 'blue');
        await Transaction.findByIdAndUpdate(transactionId, { amount: 750 });
        const updatedTransaction = await Transaction.findById(transactionId);
        log('✅ Transaction updated!', 'green');
        log(`   New amount: ₹${updatedTransaction.amount}`, 'yellow');

        // Test 8: User Count
        log('\n📈 Test 8: Counting total users...', 'blue');
        const userCount = await User.countDocuments();
        log(`✅ Total users in database: ${userCount}`, 'green');

        // Cleanup
        log('\n🧹 Cleaning up test data...', 'blue');
        await Transaction.findByIdAndDelete(transactionId);
        await User.findByIdAndDelete(userId);
        log('✅ Test data cleaned up!', 'green');

        // Summary
        log('\n' + '='.repeat(50), 'blue');
        log('🎉 ALL TESTS PASSED!', 'green');
        log('='.repeat(50), 'blue');
        log('\n✨ MongoDB Atlas integration is working perfectly!', 'green');
        log('   - Database connection: ✓', 'yellow');
        log('   - User operations: ✓', 'yellow');
        log('   - Authentication: ✓', 'yellow');
        log('   - Transaction CRUD: ✓', 'yellow');

    } catch (error) {
        log('\n❌ TEST FAILED!', 'red');
        log(`Error: ${error.message}`, 'red');

        // Cleanup on error
        if (transactionId) await Transaction.findByIdAndDelete(transactionId).catch(() => { });
        if (userId) await User.findByIdAndDelete(userId).catch(() => { });

        process.exit(1);
    } finally {
        await mongoose.connection.close();
        log('\n👋 Database connection closed.', 'blue');
    }
}

// Run tests
runTests();
