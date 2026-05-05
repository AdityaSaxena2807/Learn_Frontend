import { useState } from "react";
import toast from "react-hot-toast";

function AddStudent() {
  const [fetchedData, setFetchedData] = useState([]);
  const [studentData, setStudentData] = useState({
    name: "",
    class: "",
    section: "",
    roll_number: "",
    email: "",
    age: "",
    phone: "",
    gender: "",
    address: "",
    admission_date: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudentData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddStudent = () => {
    try {
      if (
        !studentData.name.trim() ||
        !studentData.class.trim() ||
        !studentData.section.trim() ||
        !studentData.roll_number.trim() ||
        !studentData.email.trim()
      ) {
        toast.error("Please fill all required fields", {
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
        return;
      }

      const existingData =
        JSON.parse(localStorage.getItem("userDetails")) || {};

      const studentsArray = existingData?.students || [];

      const newStudentId = studentsArray.length
        ? studentsArray[studentsArray.length - 1].id + 1
        : 1;

      const newUserId = studentsArray.length
        ? studentsArray[studentsArray.length - 1].user_id + 1
        : 1;

      const newStudent = {
        id: newStudentId,
        user_id: newUserId,
        name: studentData.name.trim(),
        class: studentData.class.trim(),
        section: studentData.section.trim(),
        roll_number: studentData.roll_number.trim(),
        email: studentData.email.trim(),
        age: studentData.age,
        phone: studentData.phone.trim(),
        gender: studentData.gender,
        address: studentData.address.trim(),
        admission_date: studentData.admission_date,
      };

      const updatedData = {
        ...existingData,
        students: [...studentsArray, newStudent],
      };

      localStorage.setItem("userDetails", JSON.stringify(updatedData));
      setFetchedData(updatedData.students);

      setStudentData({
        name: "",
        class: "",
        section: "",
        roll_number: "",
        email: "",
        age: "",
        phone: "",
        gender: "",
        address: "",
        admission_date: "",
      });

      toast.success("Student added successfully", {
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
    } catch (error) {
      console.error("Error message:", error?.message);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-300 p-6">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-lg">
        <h2 className="mb-6 text-2xl font-bold text-slate-800">Add Student</h2>

        

        <div className="grid gap-4 md:grid-cols-2">
          <input
            name="name"
            value={studentData.name}
            onChange={handleChange}
            type="text"
            placeholder="Enter Name"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <input
            name="class"
            value={studentData.class}
            onChange={handleChange}
            type="text"
            placeholder="Enter Class"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <input
            name="section"
            value={studentData.section}
            onChange={handleChange}
            type="text"
            placeholder="Enter Section"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <input
            name="roll_number"
            value={studentData.roll_number}
            onChange={handleChange}
            type="text"
            placeholder="Enter Roll Number"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <input
            name="email"
            value={studentData.email}
            onChange={handleChange}
            type="email"
            placeholder="Enter Email"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <input
            name="age"
            value={studentData.age}
            onChange={handleChange}
            type="number"
            placeholder="Enter Age"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <input
            name="phone"
            value={studentData.phone}
            onChange={handleChange}
            type="text"
            placeholder="Enter Phone"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <select
            name="gender"
            value={studentData.gender}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <input
            name="admission_date"
            value={studentData.admission_date}
            onChange={handleChange}
            type="date"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <input
            name="address"
            value={studentData.address}
            onChange={handleChange}
            type="text"
            placeholder="Enter Address"
            className="md:col-span-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <button
          onClick={handleAddStudent}
          className="mt-6 w-full rounded-lg bg-black px-4 py-3 font-medium text-white transition hover:bg-slate-800 active:scale-[0.98]"
        >
          Add Student
        </button>
      </div>
    </div>
  );
}

export default AddStudent;