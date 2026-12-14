const os = require('os');

const formatStatus = (user, branch = 'dev') => {
  const timestamp = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return {
    developer: user,
    branch,
    nodeVersion: process.version,
    platform: os.platform(),
    updatedAt: timestamp,
  };
};

console.log('Hello, Gangadhar!');
console.table(formatStatus('Gangadhar', 'dev'));