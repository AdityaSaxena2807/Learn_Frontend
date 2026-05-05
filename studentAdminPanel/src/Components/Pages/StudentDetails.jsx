import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import ConfirmModal from "../Common/ConfirmModal";
import fetchDatabase from "../apiFetch/StudentApi";
import { useParams, useNavigate } from "react-router-dom";
function StudentDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const activeId = Number(id) || 1;
  const [student, setStudent] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    title: "",
    message: "",
    confirmText: "Confirm",
    onConfirm: null,
  });
  const [editData, setEditData] = useState({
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
    user_id: "",
  });
  useEffect(() => {
    const loadStudent = async () => {
      const data = await fetchDatabase();
      if (!data) return;
      const foundStudent = data.students.find(
        (student) => student.user_id === activeId,
      );

      setStudent(foundStudent);
    };

    loadStudent();
  }, [id]);

  if (!student) {
    return (
      <div className="px-6 py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-800">
            Student not found
          </h1>
          <p className="mt-2 text-slate-500">
            The student details could not be loaded.
          </p>
        </div>
      </div>
    );
  }
  async function handleDelete(id) {
    const data = await fetchDatabase();
    const newStudentArray = data.students.filter(
      (student) => student.user_id !== id,
    );

    const updatedData = {
      ...data,
      students: newStudentArray,
    };

    localStorage.setItem("userDetails", JSON.stringify(updatedData));
    toast.success("Deleted successfully", {
      style: {
        borderRadius: "10px",
        background: "#333",
        color: "#fff",
      },
    });
    navigate("/allStudents");
  }

  function handleEdit() {
    if (!student) return;

    setEditData(student);
    setIsEditing(true);
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setEditData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSave() {
    const existingData = JSON.parse(localStorage.getItem("userDetails"));
    if (!existingData) return;

    const updatedStudents = existingData.students.map((item) =>
      item.user_id === student.user_id ? editData : item,
    );

    const updatedData = {
      ...existingData,
      students: updatedStudents,
    };

    localStorage.setItem("userDetails", JSON.stringify(updatedData));
    setStudent(editData);
    setIsEditing(false);

    toast.success("Student Updated successfully", {
      style: {
        borderRadius: "10px",
        background: "#333",
        color: "#fff",
      },
    });
  }

  function handleCancel() {
    setIsEditing(false);
  }

  function openDeleteModal() {
    setModalConfig({
      isOpen: true,
      title: "Delete Student",
      message: `Are you sure you want to delete ${student?.name}?`,
      confirmText: "Delete",
      onConfirm: () => {
        handleDelete(student.user_id);
        closeModal();
      },
    });
  }

  function openSaveModal() {
    setModalConfig({
      isOpen: true,
      title: "Save Changes",
      message: "Are you sure you want to save the edited student information?",
      confirmText: "Save",
      onConfirm: () => {
        handleSave();
        closeModal();
      },
    });
  }

  function closeModal() {
    setModalConfig({
      isOpen: false,
      title: "",
      message: "",
      confirmText: "Confirm",
      onConfirm: null,
    });
  }

  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white shadow-xl overflow-hidden">
        <div className="border-b border-slate-200 bg-slate-50 px-8 py-6">
          <h1 className="text-3xl font-bold tracking-tight text-slate-800">
            Student Details
          </h1>
          <p className="mt-2 text-blue-500">
            Complete profile information of the selected student
          </p>
          <div className="mt-4 flex justify-end gap-3">
            {!isEditing ? (
              <button
                className="rounded-xl px-4 py-2 text-sm font-medium bg-black text-white hover:bg-slate-800"
                onClick={handleEdit}
              >
                Edit
              </button>
            ) : (
              <>
                <button
                  className="rounded-xl px-4 py-2 text-sm font-medium bg-green-800 text-white hover:bg-green-700"
                  onClick={openSaveModal}
                >
                  Save
                </button>
                <button
                  className="rounded-xl px-4 py-2 text-sm font-medium bg-red-800 text-white hover:bg-red-700"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </>
            )}
            <button
              className="rounded-xl px-4 py-2 text-sm font-medium bg-black text-white hover:bg-slate-800"
              onClick={openDeleteModal}
            >
              Delete
            </button>
          </div>
        </div>

        <div className="p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Name</p>
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={editData.name}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              ) : (
                <h2 className="mt-1 text-xl font-semibold text-slate-800">
                  {student.name}
                </h2>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Class</p>
              {isEditing ? (
                <input
                  type="text"
                  name="class"
                  value={editData.class}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              ) : (
                <h2 className="mt-1 text-xl font-semibold text-slate-800">
                  {student.class}
                </h2>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Section</p>
              {isEditing ? (
                <input
                  type="text"
                  name="section"
                  value={editData.section}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              ) : (
                <h2 className="mt-1 text-xl font-semibold text-slate-800">
                  {student.section}
                </h2>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Roll Number</p>
              {isEditing ? (
                <input
                  type="text"
                  name="roll_number"
                  value={editData.roll_number}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              ) : (
                <h2 className="mt-1 text-xl font-semibold text-slate-800">
                  {student.roll_number}
                </h2>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Email</p>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={editData.email}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              ) : (
                <h2 className="mt-1 text-xl font-semibold text-slate-800">
                  {student.email}
                </h2>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Phone</p>
              {isEditing ? (
                <input
                  type="text"
                  name="phone"
                  value={editData.phone}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              ) : (
                <h2 className="mt-1 text-xl font-semibold text-slate-800">
                  {student.phone}
                </h2>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Gender</p>
              {isEditing ? (
                <input
                  type="text"
                  name="gender"
                  value={editData.gender}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              ) : (
                <h2 className="mt-1 text-xl font-semibold text-slate-800">
                  {student.gender}
                </h2>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Age</p>
              {isEditing ? (
                <input
                  type="text"
                  name="age"
                  value={editData.age}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              ) : (
                <h2 className="mt-1 text-xl font-semibold text-slate-800">
                  {student.age}
                </h2>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-2">
              <p className="text-sm font-medium text-slate-500">Address</p>
              {isEditing ? (
                <input
                  name="address"
                  value={editData.address}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              ) : (
                <h2 className="mt-1 text-lg font-semibold text-slate-800">
                  {student.address}
                </h2>
              )}
            </div>
          </div>
        </div>
        <ConfirmModal
          isOpen={modalConfig.isOpen}
          title={modalConfig.title}
          message={modalConfig.message}
          confirmText={modalConfig.confirmText}
          cancelText="Cancel"
          onConfirm={modalConfig.onConfirm}
          onCancel={closeModal}
        />
      </div>
    </div>
  );
}

export default StudentDetails;
