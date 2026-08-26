const { Client } = require('pg');

const client = new Client({
  connectionString: 'postgresql://postgres.nmecenqfzkehxrjsvqqw:Valli**0987@aws-0-ap-southeast-2.pooler.supabase.com:5432/postgres'
});

async function fixSchema() {
  try {
    await client.connect();
    
    console.log('Fixing products table...');
    await client.query('ALTER TABLE products ALTER COLUMN category DROP NOT NULL');
    await client.query('ALTER TABLE products ALTER COLUMN department DROP NOT NULL');
    
    console.log('Fixing collections table...');
    await client.query("ALTER TABLE collections ADD COLUMN IF NOT EXISTS visibility VARCHAR(255) DEFAULT 'PUBLISHED' NOT NULL");
    
    console.log('Schema fixed successfully!');
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.end();
  }
}

fixSchema();
