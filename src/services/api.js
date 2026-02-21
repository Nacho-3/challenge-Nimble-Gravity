const BASE_URL = 'https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net/api';

export const getMyData = async () => {
  const response = await fetch(`${BASE_URL}/candidate/get-by-email?email=ignaciorostagno5@gmail.com`);
  return await response.json();
};

export const getJobs = async () => {
  const response = await fetch(`${BASE_URL}/jobs/get-list`);
  return await response.json();
};

export const apply = async (datos) => {
  const response = await fetch(`${BASE_URL}/candidate/apply-to-job`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });
  return await response.json();
};