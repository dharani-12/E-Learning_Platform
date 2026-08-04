// Change to 'bcryptjs' if you installed option B

const bcrypt = require('bcryptjs')

const plainPassword = 'SnehaRun*88';
const saltRounds = 10; // 10 rounds is the standard for production in 2026

async function managePassword() {
  try {
    // 1. Generate the bcrypt hash (the salt is automatically embedded inside)
    const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);
    console.log('Generated Hash:', hashedPassword);

    // 2. Verify a password attempt against the generated hash
    const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
    console.log('Does the password match?:', isMatch); // Outputs: true

  } catch (error) {
    console.error('Error handling password:', error);
  }
}

managePassword();
