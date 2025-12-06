import { useState } from "react";

export default function EditForm({ section, initialData, onSubmit, onCancel }) {
  const [formValues, setFormValues] = useState(initialData);

  const change = (field, value) => {
    setFormValues(prev => ({ ...prev, [field]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    onSubmit(formValues);
  };

  return (
    <form onSubmit={submit}>
      <h2>Edit {section}</h2>

      {/* PERSONAL */}
      {section === "personal" && (
        <>
          <input
            type="text"
          placeholder="First Name"
            value={formValues.firstName}
            onChange={(e) => change("firstName", e.target.value)}
          />
          <input
            type="text"
          placeholder="Second Name"
            value={formValues.secondName}
            onChange={(e) => change("secondName", e.target.value)}
          />
          <input
            type="text"
          placeholder="Third Name"
            value={formValues.thirdName}
            onChange={(e) => change("thirdName", e.target.value)}
          />
        </>
      )}

      {/* EDUCATION */}
      {section === "education" && (
        <>
          <input
            type="text"
          placeholder="School"
            value={formValues.school}
            onChange={(e) => change("school", e.target.value)}
          />
          <input
            type="text"
          placeholder="Study"
            value={formValues.study}
            onChange={(e) => change("study", e.target.value)}
          />
          <input
            type="text"
          placeholder="Date"
            value={formValues.date}
            onChange={(e) => change("date", e.target.value)}
          />
        </>
      )}

      {/* EXPERIENCE */}
      {section === "experience" && (
        <>
          <input
            type="text"
          placeholder="Company"
            value={formValues.company}
            onChange={(e) => change("company", e.target.value)}
          />
          <input
            type="text"
          placeholder="Position"
            value={formValues.position}
            onChange={(e) => change("position", e.target.value)}
          />
          <input
            type="text"
          placeholder="Responsibilities"
            value={formValues.responsibilities}
            onChange={(e) => change("responsibilities", e.target.value)}
          />
          <input
            type="text"
          placeholder="Work Date"
            value={formValues.workDate}
            onChange={(e) => change("workDate", e.target.value)}
          />
        </>
      )}

      <button type="submit">Save</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}
