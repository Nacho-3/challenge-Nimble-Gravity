import { useState } from 'react';

const JobList = ({ jobs, alEnviar }) => {
  return (
    <div>
      {jobs.map((job) => (
        <TarjetaTrabajo key={job.id} job={job} alEnviar={alEnviar} />
      ))}
    </div>
  );
};

const TarjetaTrabajo = ({ job, alEnviar }) => {
  const [url, setUrl] = useState('');
  const [enviando, setEnviando] = useState(false);

  const clickBoton = async () => {
    if (!url) return alert("Pon la URL de tu GitHub");
    
    setEnviando(true);
    try {
      const res = await alEnviar(job.id, url);
      if (res.ok) alert("Postulado con éxito");
    } catch (e) {
      alert("Hubo un error al enviar");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div style={{ border: '1px solid #ddd', margin: '10px 0', padding: '15px', borderRadius: '8px' }}>
      <h3>{job.title}</h3>
      <input 
        type="text" 
        placeholder="URL del repositorio" 
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ marginRight: '10px', padding: '5px' }}
      />
      <button onClick={clickBoton} disabled={enviando}>
        {enviando ? "Enviando..." : "Submit"}
      </button>
    </div>
  );
};

export default JobList;