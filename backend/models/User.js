import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
  },
  username: {
    type: String,
    trim: true,
    unique: true,
    sparse: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
    lowercase: true,
    trim: true,
  },
  password_hash: {
    type: String,
  },
  password: {
    type: String,
    select: false,
  },
  profileImage: {
    type: String,
    default: null,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  completed_topics: {
    type: [String],
    default: [],
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  problemSolved: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Problem',
  }],
}, {
  timestamps: true,
});

// Keep name and username synchronized across SmartLearn and Placement Readiness features
userSchema.pre('save', async function () {
  if (!this.name && this.username) {
    this.name = this.username;
  }
  if (!this.username && this.name) {
    this.username = this.name;
  }

  if (this.isModified('password') && this.password && !this.password.startsWith('$2')) {
    const hashed = await bcrypt.hash(this.password, 10);
    this.password = hashed;
    this.password_hash = hashed;
  }
});

// Compare entered password against either password_hash or password
userSchema.methods.matchPassword = async function (enteredPassword) {
  const hash = this.password_hash || this.password;
  if (!hash) return false;
  return bcrypt.compare(enteredPassword, hash);
};

const User = mongoose.model('User', userSchema);
export default User;
