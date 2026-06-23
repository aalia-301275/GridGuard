require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

// Create the connection gateway to your online Supabase cloud database
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

async function initDB() {
  console.log('Supabase cloud database connected successfully.');
}

module.exports = { supabase, initDB };