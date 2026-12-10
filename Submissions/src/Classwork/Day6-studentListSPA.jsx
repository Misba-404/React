import { useState } from "react";

function Student() {
  const [items, setItems] = useState([]);

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [cls, setCls] = useState("");

  const [editingRoll, setEditingRoll] = useState(null);
  const [editedName, setEditedName] = useState("");
  const [editedRoll, setEditedRoll] = useState("");
  const [editedClass, setEditedClass] = useState("");

  const [searchTerm, setSearchTerm] = useState("");

  // Add
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !roll.trim() || !cls.trim()) {
      alert("Enter all fields");
      return;
    }

    if (items.filter((item) => item.roll === roll.trim()).length > 0) {
      alert("Roll number already exists");
      return;
    }

    var newItem = {
      id: items.length + 1,
      name: name,
      roll: roll.trim(),
      class: cls,
    };

    setItems([...items, newItem]);

    setName("");
    setRoll("");
    setCls("");
  };

  // Delete
  const handleDelete = (roll) => {
    setItems(items.filter((item) => item.roll !== roll));
  };

  // Edit
  const handleEdit = (item) => {
    setEditingRoll(item.roll);
    setEditedName(item.name);
    setEditedRoll(item.roll);
    setEditedClass(item.class);
  };

  // Save
  const handleSave = () => {
    if (!editedName.trim() || !editedRoll.trim() || !editedClass.trim()) {
      alert("Enter all fields");
      return;
    }

    const duplicate = items.filter(
      (item) => item.roll !== editingRoll && item.roll === editedRoll.trim(),
    );

    if (duplicate.length > 0) {
      alert("Roll number already exists");
      return;
    }

    const updatedItems = items.map((item) => {
      if (item.roll === editingRoll) {
        return {
          ...item,
          name: editedName,
          roll: editedRoll.trim(),
          class: editedClass,
        };
      }
      return item;
    });

    setItems(updatedItems);
    setEditingRoll(null);
  };

  // Cancel
  const handleCancel = () => {
    setEditingRoll(null);
  };

  // Search
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="container">
      <h2>Student List Management</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Roll Number"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
        />

        <input
          placeholder="Class"
          value={cls}
          onChange={(e) => setCls(e.target.value)}
        />

        <button className="btn btn-success" type="submit">
          Add Student
        </button>
      </form>

      <br />

      <input
        placeholder="Search Name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <br />
      <br />

      <table className="table table-bordered table-dark">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Roll Number</th>
            <th>Class</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredItems.map((item) => (
            <tr key={item.roll}>
              <td>{item.id}</td>

              <td>
                {editingRoll === item.roll ? (
                  <input
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                  />
                ) : (
                  item.name
                )}
              </td>

              <td>
                {editingRoll === item.roll ? (
                  <input
                    value={editedRoll}
                    onChange={(e) => setEditedRoll(e.target.value)}
                  />
                ) : (
                  item.roll
                )}
              </td>

              <td>
                {editingRoll === item.roll ? (
                  <input
                    value={editedClass}
                    onChange={(e) => setEditedClass(e.target.value)}
                  />
                ) : (
                  item.class
                )}
              </td>

              <td>
                {editingRoll === item.roll ? (
                  <>
                    <button className="btn btn-success" onClick={handleSave}>
                      Save
                    </button>

                    <button
                      className="btn btn-secondary"
                      onClick={handleCancel}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      className="btn btn-primary"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(item.roll)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredItems.length === 0 && <p>No students found</p>}
    </div>
  );
}

export default Student;
