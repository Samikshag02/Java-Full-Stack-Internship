package Day3;

abstract class Person {

    private String name;
    private int age;

    // Constructor
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    // Getter and Setter Methods
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        this.age = age;
    }

    // Abstract Method
    public abstract void displayDetails();
}

// Student Class
class Student extends Person {

    private int rollNo;
    private double marks;

    public Student(String name, int age,
            int rollNo, double marks) {

        super(name, age);
        this.rollNo = rollNo;
        this.marks = marks;
    }

    @Override
    public void displayDetails() {

        System.out.println("Student Details");
        System.out.println("Name: " + getName());
        System.out.println("Age: " + getAge());
        System.out.println("Roll Number: " + rollNo);
        System.out.println("Marks: " + marks);
    }
}

// Employee Class
class Employee extends Person {

    private int employeeId;
    private double salary;

    public Employee(String name, int age,
            int employeeId, double salary) {

        super(name, age);
        this.employeeId = employeeId;
        this.salary = salary;
    }

    @Override
    public void displayDetails() {

        System.out.println("Employee Details");
        System.out.println("Name: " + getName());
        System.out.println("Age: " + getAge());
        System.out.println("Employee ID: " + employeeId);
        System.out.println("Salary: " + salary);
    }
}

// Main Class
public class OOPDemo {

    public static void main(String[] args) {

        Person student = new Student(
                "Aditi Patil", 21, 101, 92.5);

        Person employee = new Employee(
                "Rahul Sharma", 28, 1001, 45000);

        student.displayDetails();

        System.out.println("--------------------");

        employee.displayDetails();
    }
}
