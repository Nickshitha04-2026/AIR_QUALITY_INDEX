import mysql.connector

# Establish a connection to the database
connection = mysql.connector.connect(
    host='localhost',  # or your MySQL server address
    user='root',
    database='data'  # if you want to connect to a specific database
)

# Check if the connection is successful
if connection.is_connected():
    print("Connected to MySQL")

cursor = connection.cursor()

cursor.execute("insert into hello values (1, 'hello'), (2, 'hi')")

connection.commit()

# Close the connection when done
connection.close()
