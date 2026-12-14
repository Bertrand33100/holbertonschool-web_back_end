const express = require('express');
const fs = require('fs');

const app = express();

function formatStudents(content) {
  const lines = content.split(/\r?\n/).filter((line) => line.trim() !== '');
  const students = lines.slice(1).map((line) => line.split(','));
  const fields = {};

  students.forEach(([firstName, , , field]) => {
    if (!fields[field]) {
      fields[field] = [];
    }
    fields[field].push(firstName);
  });

  const output = [`Number of students: ${students.length}`];
  Object.entries(fields).forEach(([field, firstNames]) => {
    output.push(`Number of students in ${field}: ${firstNames.length}. List: ${firstNames.join(', ')}`);
  });

  return output.join('\n');
}

app.get('/', (request, response) => {
  response.type('text/plain').send('Hello Holberton School!');
});

app.get('/students', (request, response) => {
  const databasePath = process.argv[2];
  const heading = 'This is the list of our students';

  if (!databasePath) {
    response.status(500).type('text/plain').send(`${heading}\nCannot load the database`);
    return;
  }

  fs.readFile(databasePath, 'utf8', (error, content) => {
    if (error) {
      response.status(500).type('text/plain').send(`${heading}\nCannot load the database`);
      return;
    }

    response.type('text/plain').send(`${heading}\n${formatStudents(content)}`);
  });
});

app.use((request, response) => {
  response.status(404).type('text/plain').send('Not Found');
});

app.listen(1245);

module.exports = app;
