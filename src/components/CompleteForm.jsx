import { useState } from "react";

function CompleteForm() {
  const [formData, setFormData] = useState({
    username: "",
    country: "",
    gender: "",
    newsletter: false,
    interests: [],
  });

  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setFormData((prev) => ({ 
        ...prev, 
        [field]: value 
    }));

    if(errors[field]) {
        setErrors(prev => ({
            ...prev,
            [field]: '' 
        }));
    };
  };

  const handleInterestChange = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest) // Rimuovi se già presente
        : [...prev.interests, interest], // Aggiungi se non presente
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
        newErrors.username = 'Username Obbligatorio';
    }else if (formData.username.length < 4){
        newErrors.username = 'Username troppo corto';
    }

    if(!formData.country) {
        newErrors.country = 'seleziona 1 paese';
    }

    if(!formData.gender) {
        newErrors.gender = 'seleziona un genere';
    }

    if(!formData.newsletter) {
        newErrors.newsletter = 'OBBLIGATORIO accettare le nostre notizie più importanti che potranno cambiare la tua via'
    }

    if(formData.interests.length < 2){
        newErrors.interests = 'seleziona almeno 2 interessi'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0;
  }

  const handleSubmit = (e) =>{
    e.preventDefault();

    if (validateForm()){
        console.log('Dati: ', formData)
    }else{
        console.log('Form non valido', formData)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Input text */}
      <div>
        <label>Username:</label>
        <input
          type="text"
          value={formData.username}
          onChange={(e) => updateField("username", e.target.value)}
          style={{border: errors.username ? '2px solid red' : '1px solid gray'}}
        />
      </div>
      {/* Select dropdown */}
      <div>
        <label>Paese:</label>
        <select
          value={formData.country}
          onChange={(e) => updateField("country", e.target.value)}
          style={{border: errors.country ? '2px solid red' : '1px solid gray'}}
        >
          <option value="">Seleziona un paese</option>
          <option value="italy">Italia</option>
          <option value="france">Francia</option>
          <option value="germany">Germania</option>
        </select>
      </div>
      {/* Radio buttons */}
      <div
        style={{border: errors.gender ? '2px solid red' : '0px solid gray'}}>

        <label>Genere:</label>
        <label>
          <input
            type="radio"
            value="male"
            checked={formData.gender === "male"}
            onChange={(e) => updateField("gender", e.target.value)}
          />
          Maschio
        </label>
        <label>
          <input
            type="radio"
            value="female"
            checked={formData.gender === "female"}
            onChange={(e) => updateField("gender", e.target.value)}
          />
          Femmina
        </label>
      </div>
      {/* Checkbox singolo */}
      <div style={{ border: errors.newsletter ? '2px solid red' : '1px solid transparent'}}>
        <label>
          <input
            type="checkbox"
            checked={formData.newsletter}
            onChange={(e) => updateField("newsletter", e.target.checked)}
            style={{border: errors.interests ? '2px solid red' : 'transparent' }}
          />
          Iscriviti alla newsletter
        </label>
      </div>
      {/* Checkbox multipli */}
      <div>
        <label>Interessi:</label>
        {["Sport", "Musica", "Viaggi", "Tecnologia"].map((interest) => (
          <label key={interest}
            style={{border: errors.interests ? '2px solid red' : 'transparent' }}>
            <input
              type="checkbox"
              checked={formData.interests.includes(interest)}
              onChange={() => handleInterestChange(interest)}
            />
            {interest}
          </label>
        ))}
      </div>
      {/* Anteprima dati */}
      <div
        style={{
          marginTop: "20px",
          backgroundColor: "#f5f5f5",
          padding: "10px",
        }}
      >
        <h4>Anteprima dati:</h4>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>

      <div>
        <button type="submit">
            INVIA
        </button>
      </div>
    </form>
    );
}  


export default CompleteForm;
