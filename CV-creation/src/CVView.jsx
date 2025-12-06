export default function CVView({ data, onEditPersonal, onEditEducation, onEditExperience, onAddEducation, onAddExperience }) {
  const personal = data.personal;
  const education = data.education;   // first education entry
  const experience = data.experience; // first experience entry

  return (
    <>
      {/* PERSONAL */}
      <section>
        <h1>Personal Information</h1>

        <h2>First Name: {personal.firstName}</h2>
        <h2>Second Name: {personal.secondName}</h2>
        <h2>Third Name: {personal.thirdName}</h2>

        <button onClick={onEditPersonal}>Edit</button>
      </section>

      {/* EDUCATION */}
      <section>
        <h1>Educational Experience</h1>

        
        {education.map((item, index) => (
          <div key={item.id}>
            <h2>School: {item.school}</h2>
            <h2>Study: {item.study}</h2>
            <h2>Date of study: {item.date}</h2>

            <button onClick={() => onEditEducation(index)}>Edit</button>
            <button onClick={onAddEducation}>Add Education</button>
          </div>
        ))}
      </section>

      {/* EXPERIENCE */}
      <section>
        <h1>Practical Experience</h1>

        
        {experience.map((item, index) => (
          <div key={item.id}>
            <h2>Company Name: {item.company}</h2>
            <h2>Position: {item.position}</h2>
            <h2>Responsibilities: {item.responsibilities}</h2>
            <h2>Date: {item.workDate}</h2>

            <button onClick={() => onEditExperience(index)}>Edit</button>
            <button onClick={onAddExperience}>Add Experience</button>
          </div>
        ))}
      </section>
    </>
  );
}
