const greet = (name, role = 'Developer') => {
  const date = new Date().toLocaleDateString('en-IN');
  return `Hello, ${name}! Role: ${role} | Date: ${date}`;
};

console.log('Hello, Gangadhar!');
console.log(greet('Gangadhar', 'Full-Stack Developer'));
