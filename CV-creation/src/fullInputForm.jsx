import { useState } from "react";

export default function FullInputForm({ onSubmit }) {

  const [personal, setPersonal] = useState({
    firstName: "",
    secondName: "",
    thirdName: ""
  });

  const [education, setEducation] = useState({
    school: "",
    study: "",
    date: ""
  });

  const [experience, setExperience] = useState({
    company: "",
    position: "",
    responsibilities: "",
    workDate: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      personal,
      education,
      experience
    });
  };

  return (
    <form id="inputForm" onSubmit={handleSubmit}>

      {/* PERSONAL */}
      <fieldset>
        <legend>Personal Info</legend>

        <input
          type="text"
          placeholder="First Name"
          value={personal.firstName}
          onChange={(e) =>
            setPersonal({ ...personal, firstName: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Second Name"
          value={personal.secondName}
          onChange={(e) =>
            setPersonal({ ...personal, secondName: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Third Name"
          value={personal.thirdName}
          onChange={(e) =>
            setPersonal({ ...personal, thirdName: e.target.value })
          }
        />
      </fieldset>

      {/* EDUCATION */}
      <fieldset>
        <legend>Education</legend>

        <input
          type="text"
          placeholder="School"
          value={education.school}
          onChange={(e) =>
            setEducation({ ...education, school: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Study"
          value={education.study}
          onChange={(e) =>
            setEducation({ ...education, study: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Date"
          value={education.date}
          onChange={(e) =>
            setEducation({ ...education, date: e.target.value })
          }
        />
      </fieldset>

      {/* EXPERIENCE */}
      <fieldset>
        <legend>Experience</legend>

        <input
          type="text"
          placeholder="Company"
          value={experience.company}
          onChange={(e) =>
            setExperience({ ...experience, company: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Position"
          value={experience.position}
          onChange={(e) =>
            setExperience({ ...experience, position: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Responsibilities"
          value={experience.responsibilities}
          onChange={(e) =>
            setExperience({ ...experience, responsibilities: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Work Date"
          value={experience.workDate}
          onChange={(e) =>
            setExperience({ ...experience, workDate: e.target.value })
          }
        />
      </fieldset>

      <button type="submit">Submit</button>
    </form>
  );
}
