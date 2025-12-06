export default function CVView({ data, onEditPersonal, onEditEducation, onEditExperience }) {
  const personal = data.personal;
  const education = data.education[0];   // first education entry
  const experience = data.experience[0]; // first experience entry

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

        <h2>School: {education.school}</h2>
        <h2>Study: {education.study}</h2>
        <h2>Date: {education.date}</h2>

        <button onClick={onEditEducation}>Edit</button>
      </section>

      {/* EXPERIENCE */}
      <section>
        <h1>Practical Experience</h1>

        <h2>Company: {experience.company}</h2>
        <h2>Position: {experience.position}</h2>
        <h2>Responsibilities: {experience.responsibilities}</h2>
        <h2>Date: {experience.workDate}</h2>

        <button onClick={onEditExperience}>Edit</button>
      </section>
    </>
  );
}
