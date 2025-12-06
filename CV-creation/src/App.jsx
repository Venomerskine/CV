import { useState } from 'react'
import './App.css'
import FullInputForm from './fullInputForm';
import CVView from './CVView';
import EditForm from './EditForm';

function App() {
  const [cvData, setCvData] = useState({
    personal: {},
    education: [], 
    experience: [] 
});

const [mode, setMode] = useState('INPUT');
const [editSection, setEditSection] = useState(null);
const [editIndex, setEditIndex] = useState(null); 

const startEdit = (section, index = null) => {
  setEditSection(section);
  setEditIndex(index);
  setMode("EDIT");
};


const handleEditSubmit = (updatedData) => {
  setCvData(prev => {
    if (editSection === "personal") {
      return { ...prev, personal: updatedData };
    }

    if (editSection === "education") {
      const newEdu = [...prev.education];
      newEdu[editIndex] = updatedData;
      return { ...prev, education: newEdu };
    }

    if (editSection === "experience") {
      const newExp = [...prev.experience];
      newExp[editIndex] = updatedData;
      return { ...prev, experience: newExp };
    }

    return prev;
  });

  setMode("VIEW");
  setEditSection(null);
  setEditIndex(null);
};

const addEducation = () => {
  const newItem = {
    id: crypto.randomUUID(),
    school: "",
    study: "",
    date: ""
  };
  setCvData(prev => ({
    ...prev,
    education: [...prev.education, newItem]
  }));
  startEdit("education", prev.education.length); 
};

const addExperience = () => {
  const newItem = {
    id: crypto.randomUUID(),
    company: "",
    position: "",
    responsibilities: "",
    workDate: ""
  };
  setCvData(prev => ({
    ...prev,
    experience: [...prev.experience, newItem]
  }));
  startEdit("experience", prev.experience.length);
};



    return (
  <>
     {mode === 'INPUT' && (
      <FullInputForm
        onSubmit={(data) => {
          setCvData({
            personal: data.personal,
            education: [data.education],
            experience: [data.experience]
          });

          setMode('VIEW');
        }}
      />
    )}

  {mode === 'VIEW' && (
  <CVView
    data={cvData}
    onEditPersonal={() => startEdit("personal")}
    onEditEducation={(index) => startEdit("education", index)}
    onEditExperience={(index) => startEdit("experience", index)}
    onAddEducation={addEducation}
    onAddExperience={addExperience}
  />
)}

{mode === 'EDIT' && (
  <EditForm
    section={editSection}
    initialData={
      editSection === "personal" ? cvData.personal :
      editSection === "education" ? cvData.education[editIndex] :
      cvData.experience[editIndex]
    }
    onSubmit={handleEditSubmit}
    onCancel={() => setMode('VIEW')}
  />
)}
  </>
);
}

export default App;

