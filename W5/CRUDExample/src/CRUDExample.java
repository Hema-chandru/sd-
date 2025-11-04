import java.sql.*;

public class CRUDExample {

    private static final String JDBC_URL = "jdbc:mysql://localhost:3306/Narasimha";
    private static final String USERNAME = "root";   // your MySQL username
    private static final String PASSWORD = "Yash@4606";  // your MySQL password

    public static void main(String[] args) {
        try (Connection conn = DriverManager.getConnection(JDBC_URL, USERNAME, PASSWORD)) {
            System.out.println("✅ Connected to database!");

            createRecord(conn, "Happy Junnu", 50000);
            readRecords(conn);
            updateRecord(conn, 1, "Happy Updated", 55000);
            readRecords(conn);
            deleteRecord(conn, 1);
            readRecords(conn);

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    private static void createRecord(Connection conn, String name, int salary) throws SQLException {
        String sql = "INSERT INTO employees (name, salary) VALUES (?, ?)";
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, name);
            ps.setInt(2, salary);
            ps.executeUpdate();
            System.out.println("✅ Record added!");
        }
    }

    private static void readRecords(Connection conn) throws SQLException {
        String sql = "SELECT * FROM employees";
        try (
            Statement stmt = conn.createStatement();
            ResultSet rs = stmt.executeQuery(sql)
        ) {
            System.out.println("\n--- Employee Table ---");
            while (rs.next()) {
                System.out.println(rs.getInt("id") + " | " +
                                   rs.getString("name") + " | " +
                                   rs.getInt("salary"));
            }
        }
    }

    private static void updateRecord(Connection conn, int id, String newName, int newSalary) throws SQLException {
        String sql = "UPDATE employees SET name=?, salary=? WHERE id=?";
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, newName);
            ps.setInt(2, newSalary);
            ps.setInt(3, id);
            ps.executeUpdate();
            System.out.println("✅ Record updated!");
        }
    }

    private static void deleteRecord(Connection conn, int id) throws SQLException {
        String sql = "DELETE FROM employees WHERE id=?";
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, id);
            ps.executeUpdate();
            System.out.println("✅ Record deleted!");
        }
    }
}
