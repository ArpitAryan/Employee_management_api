const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  department: {
    type: String,
    required: [true, 'Department is required'],
    trim: true
  },
  salary: {
    type: Number,
    required: [true, 'Salary is required'],
    validate: {
      validator: function(value) {
        return value > 0;
      },
      message: 'Salary must be greater than 0'
    }
  }
}, { timestamps: true });

module.exports = mongoose.model('Employee', employeeSchema);