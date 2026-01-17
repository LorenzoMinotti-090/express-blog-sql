import mysql from "mysql2";

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "blog_db",
  port: 3306
});

connection.connect((err) => {
  if (err) {
    console.error(" Errore db:", err.message);
  } else {
    console.log(" connesso a msql");
  }
});

export default connection;
