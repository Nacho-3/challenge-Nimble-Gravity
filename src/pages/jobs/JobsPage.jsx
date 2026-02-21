import { useState, useEffect } from 'react';
import { getMyData, getJobs, apply } from '../../services/api';
import JobList from '../../components/jobList';

const JobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [me, setMe] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarTodo = async () => {
      try {
        const datosMios = await getMyData();
        const listaJobs = await getJobs();
        setMe(datosMios);
        setJobs(listaJobs);
      } catch (e) {
        setError("No se pudieron cargar los datos");
      }
    };
    cargarTodo();
  }, []);

  const enviarPostulacion = async (jobId, urlRepo) => {
    const paquete = {
      uuid: me.uuid,
      jobId: jobId,
      candidateId: me.candidateId,
      applicationId: me.applicationId, 
      repoUrl: urlRepo
    };
    return await apply(paquete);
  };

  if (error) return <div>{error}</div>;
  if (!me) return <div>Cargando tus datos...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Hola {me.firstName}, estas son las vacantes:</h1>
      <JobList jobs={jobs} alEnviar={enviarPostulacion} />
    </div>
  );
};

export default JobsPage;