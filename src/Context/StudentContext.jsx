/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useEffect } from 'react';

export const StudentContext = createContext();

const initialStudents = [
  {
    id: 1,
    name: 'Navateja',
    rollNumber: 'ECE22101',
    email: 'navateja@ece.edu',
    branch: 'ECE',
    gpa: '9.4',
    phone: '9876543210',
    gender: 'Male',
    section: 'A',
    admissionYear: '2022',
    address: 'Hyderabad, India'
  },
  {
    id: 2,
    name: 'Siddharth Sen',
    rollNumber: 'ECE22102',
    email: 'siddharth.sen@ece.edu',
    branch: 'ECE',
    gpa: '8.9',
    phone: '9123456789',
    gender: 'Male',
    section: 'B',
    admissionYear: '2022',
    address: 'Bangalore, India'
  },
  {
    id: 3,
    name: 'Ishaan Malhotra',
    rollNumber: 'MECH22201',
    email: 'ishaan.malhotra@mech.edu',
    branch: 'Mechanical',
    gpa: '7.8',
    phone: '8234567890',
    gender: 'Male',
    section: 'A',
    admissionYear: '2022',
    address: 'Chennai, India'
  },
  {
    id: 4,
    name: 'Meera Krishnan',
    rollNumber: 'EEE22301',
    email: 'meera.krishnan@eee.edu',
    branch: 'EEE',
    gpa: '9.1',
    phone: '7345678901',
    gender: 'Female',
    section: 'C',
    admissionYear: '2022',
    address: 'Mumbai, India'
  },
  {
    id: 5,
    name: 'Rohan Das',
    rollNumber: 'CIVIL22401',
    email: 'rohan.das@civil.edu',
    branch: 'Civil',
    gpa: '8.2',
    phone: '6456789012',
    gender: 'Male',
    section: 'B',
    admissionYear: '2022',
    address: 'Pune, India'
  }
];

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState(() => {
    const localData = localStorage.getItem('student_management_system_data_v2');
    return localData ? JSON.parse(localData) : initialStudents;
  });

  useEffect(() => {
    localStorage.setItem('student_management_system_data_v2', JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    setStudents((prev) => [
      ...prev,
      { ...student, id: prev.length > 0 ? Math.max(...prev.map((s) => s.id)) + 1 : 1 }
    ]);
  };

  const updateStudent = (id, updatedStudent) => {
    setStudents((prev) =>
      prev.map((student) => (student.id === parseInt(id) ? { ...updatedStudent, id: parseInt(id) } : student))
    );
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== parseInt(id)));
  };

  const getStudentById = (id) => {
    return students.find((student) => student.id === parseInt(id));
  };

  return (
    <StudentContext.Provider value={{ students, addStudent, updateStudent, deleteStudent, getStudentById }}>
      {children}
    </StudentContext.Provider>
  );
};

export const useStudents = () => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudents must be used within a StudentProvider');
  }
  return context;
};

export default StudentProvider;