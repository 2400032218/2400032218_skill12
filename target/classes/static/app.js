const API_URL = "http://localhost:8080/students";

function AddStudent({ fetchStudents, editStudent, setEditStudent }) {
    const [student, setStudent] = React.useState({
        id: "",
        name: "",
        email: "",
        course: ""
    });

    React.useEffect(() => {
        if (editStudent) {
            setStudent(editStudent);
        }
    }, [editStudent]);

    function handleChange(event) {
        const { name, value } = event.target;
        setStudent({ ...student, [name]: value });
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (student.id === "" || student.name === "" || student.email === "" || student.course === "") {
            alert("Please fill all fields");
            return;
        }

        if (editStudent) {
            axios.put(`${API_URL}/${student.id}`, student)
                .then(() => {
                    alert("Student updated successfully");
                    setEditStudent(null);
                    setStudent({ id: "", name: "", email: "", course: "" });
                    fetchStudents();
                })
                .catch(() => alert("Update failed"));
        } else {
            axios.post(API_URL, student)
                .then(() => {
                    alert("Student added successfully");
                    setStudent({ id: "", name: "", email: "", course: "" });
                    fetchStudents();
                })
                .catch(() => alert("Add failed"));
        }
    }

    return (
        <div className="form-card">
            <h2>{editStudent ? "Update Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="number"
                    name="id"
                    placeholder="Student ID"
                    value={student.id}
                    onChange={handleChange}
                    disabled={editStudent !== null}
                />

                <input
                    type="text"
                    name="name"
                    placeholder="Student Name"
                    value={student.name}
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Student Email"
                    value={student.email}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="course"
                    placeholder="Course"
                    value={student.course}
                    onChange={handleChange}
                />

                <button className="add-btn" type="submit">
                    {editStudent ? "Update Student" : "Add Student"}
                </button>

                {editStudent && (
                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={() => {
                            setEditStudent(null);
                            setStudent({ id: "", name: "", email: "", course: "" });
                        }}
                    >
                        Cancel
                    </button>
                )}
            </form>
        </div>
    );
}

function StudentList({ students, fetchStudents, setEditStudent }) {
    function deleteStudent(id) {
        axios.delete(`${API_URL}/${id}`)
            .then(() => {
                alert("Student deleted successfully");
                fetchStudents();
            })
            .catch(() => alert("Delete failed"));
    }

    return (
        <div className="table-card">
            <h2>Student List</h2>

            {students.length === 0 ? (
                <h3 className="empty">No students available</h3>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Course</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {students.map((student) => (
                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.course}</td>
                                <td>
                                    <button className="edit-btn" onClick={() => setEditStudent(student)}>
                                        Update
                                    </button>

                                    <button className="delete-btn" onClick={() => deleteStudent(student.id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

function App() {
    const [students, setStudents] = React.useState([]);
    const [editStudent, setEditStudent] = React.useState(null);

    function fetchStudents() {
        axios.get(API_URL)
            .then((response) => setStudents(response.data))
            .catch(() => alert("Failed to fetch students"));
    }

    React.useEffect(() => {
        fetchStudents();
    }, []);

    return (
        <div className="container">
            <h1>Full Stack Student CRUD Application</h1>
            <p>React Frontend + Spring Boot REST API Backend</p>

            <AddStudent
                fetchStudents={fetchStudents}
                editStudent={editStudent}
                setEditStudent={setEditStudent}
            />

            <StudentList
                students={students}
                fetchStudents={fetchStudents}
                setEditStudent={setEditStudent}
            />
        </div>
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
