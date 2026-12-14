import readDatabase from '../utils';

class StudentsController {
  static async getAllStudents(request, response) {
    let students;

    try {
      students = await readDatabase(process.argv[2]);
    } catch (error) {
      return response.status(500).send('Cannot load the database');
    }

    const fields = Object.keys(students).sort((first, second) => (
      first.toLowerCase().localeCompare(second.toLowerCase())
    ));
    const output = ['This is the list of our students'];

    fields.forEach((field) => {
      const firstNames = students[field];
      output.push(`Number of students in ${field}: ${firstNames.length}. List: ${firstNames.join(', ')}`);
    });

    return response.status(200).send(output.join('\n'));
  }

  static async getAllStudentsByMajor(request, response) {
    const { major } = request.params;

    if (major !== 'CS' && major !== 'SWE') {
      return response.status(500).send('Major parameter must be CS or SWE');
    }

    let students;
    try {
      students = await readDatabase(process.argv[2]);
    } catch (error) {
      return response.status(500).send('Cannot load the database');
    }

    const firstNames = students[major] || [];
    return response.status(200).send(`List: ${firstNames.join(', ')}`);
  }
}

export default StudentsController;
