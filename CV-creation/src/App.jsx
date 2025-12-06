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
    onEditEducation={() => startEdit("education")}
    onEditExperience={() => startEdit("experience")}
  />
)}

{mode === 'EDIT' && (
  <EditForm
    section={editSection}
    initialData={
      editSection === "personal" ? cvData.personal :
      editSection === "education" ? cvData.education[0] :
      cvData.experience[0]
    }
    onSubmit={handleEditSubmit}
    onCancel={() => setMode('VIEW')}
  />
)}
  </>
);
}

export default App;

