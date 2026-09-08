async function testLogin(url: string) {
  try {
    const email = process.env.ADMIN_EMAIL || 'admin1@trs.com';
    const password = process.env.ADMIN_PASSWORD || 'Optimusprime@2026';
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    console.log(`URL: ${url} -> Status: ${res.status}`);
    if (res.ok) {
      const data = await res.json() as any;
      console.log('Login success! Token:', data.token ? 'exists' : 'missing');
      return data.token;
    }
  } catch (err) {
    console.error(`Failed for ${url}:`, (err as Error).message);
  }
  return null;
}

async function run() {
  console.log('Testing login endpoints...');
  let token = await testLogin('http://localhost:5000/api/auth/login');
  if (!token) {
    token = await testLogin('http://localhost:5000/api/v1/auth/login');
  }

  if (!token) {
    console.error('Could not obtain login token.');
    return;
  }

  // 1. Fetch members
  const membersRes = await fetch('http://localhost:5000/api/members');
  const members = await membersRes.json() as any;
  if (!Array.isArray(members) || members.length === 0) {
    console.log('No members in DB to test PUT.');
    return;
  }

  const member = members[0];
  console.log('Updating member:', member.name, 'ID:', member._id);

  // 2. Perform PUT request
  const putRes = await fetch(`http://localhost:5000/api/members/${member._id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      name: member.name,
      dept: member.dept,
      division: member.division,
      linkedin: 'https://www.linkedin.com/in/test-updated',
      instagram: 'https://www.instagram.com/test-updated'
    })
  });

  console.log('PUT Status:', putRes.status);
  const putData = await putRes.json();
  console.log('PUT Response:', JSON.stringify(putData, null, 2));
}

run().catch(console.error);
