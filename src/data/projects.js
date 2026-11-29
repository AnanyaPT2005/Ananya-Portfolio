
const projects = [
  {
    id: "insurance",
    number: "01",
    title: "Insurance Claim Management System",
    subtitle: "Simplifying medical bill processing and insurance claims",

    description:
      "A web-based application that streamlines medical insurance claim preparation by allowing users to upload medical bills, extract information using OCR, review expenses and generate structured claim reports.",

    problem:
      "Preparing medical insurance claims can involve manually reviewing bills, identifying individual expenses, organizing medical information and filling out claim documents. This process can become time-consuming and prone to data-entry errors, particularly when handling multiple bills.",

    solution:
      "The application provides a centralized workflow for managing medical bills and preparing insurance claims. Users can upload their documents, extract relevant information through an external OCR service, review and edit the extracted data, select eligible bill items and generate claim documents.",

    benefits: [
      "Reduces repetitive manual data entry through OCR-based extraction.",
      "Organizes medical bills and claim information in one application.",
      "Allows users to review and correct extracted information before generating claims.",
      "Makes it easier to select relevant expenses for individual claims.",
      "Provides structured PDF reports that can be used during the claim preparation process."
    ],

    features: [
      "User registration and authentication",
      "Patient profile management",
      "Medical bill uploads",
      "OCR-based information extraction using Veryfi API",
      "Reviewing and editing extracted bill information",
      "Selecting individual bill items for claims",
      "Claim creation and claim history",
      "PDF claim report generation"
    ],

    implementation:
      "Built using a layered Spring Boot architecture. Spring Security handles authentication, PostgreSQL stores application data, Thymeleaf renders the web interface, and the Veryfi OCR API processes uploaded medical documents.",

    technologies: [
      "Java",
      "Spring Boot",
      "Thymeleaf",
      "PostgreSQL",
      "Spring Security",
      "Veryfi OCR API"
    ],

    github:
      "https://github.com/AnanyaPT2005/Insurance-Claim-form-Generator",

    demo: "",

    cardImages: [
      "/projects/insurance-dashboard.png"
    ],

    screenshots: [
      "/projects/insurance-dashboard.png",
    ]
  },

  {
    id: "chatapp",
    number: "02",
    title: "Connect — Distributed Chat Application",
    subtitle: "Real-time communication across distributed servers",

    description:
      "A distributed real-time messaging application built to support communication across multiple backend instances. It combines WebSockets for live messaging with Redis Pub/Sub for message distribution and shared session management.",

    problem:
      "A basic real-time chat application can work well with a single backend server. However, when multiple backend instances are introduced for load balancing, messages and user sessions need to be coordinated across those instances. Without a shared communication mechanism, users connected to different servers may not receive messages consistently.",

    solution:
      "Connect uses WebSockets to establish real-time communication between clients and backend servers. Redis Pub/Sub allows messages to be distributed across multiple Spring Boot instances, while shared session management helps maintain user sessions across the distributed environment. HAProxy is used to distribute incoming traffic between backend instances.",

    benefits: [
      "Enables real-time communication without repeatedly polling the server.",
      "Supports message distribution across multiple backend instances.",
      "Demonstrates how Redis Pub/Sub can coordinate distributed services.",
      "Allows backend instances to share session information.",
      "Provides a foundation for exploring scalable real-time application architecture."
    ],

    features: [
      "User registration and authentication",
      "One-to-one messaging",
      "Group conversations",
      "Real-time communication using WebSockets",
      "Persistent message history",
      "Redis Pub/Sub message distribution",
      "Shared session management using Redis",
      "HAProxy load balancing"
    ],

    implementation:
      "The frontend is built with React, while Spring Boot provides the backend services. WebSockets handle real-time communication, Redis Pub/Sub distributes messages between backend instances, PostgreSQL stores application data, and HAProxy distributes incoming traffic.",

    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "WebSockets",
      "Redis",
      "PostgreSQL",
      "HAProxy"
    ],

    github:
      "https://github.com/AnanyaPT2005/ChatApp",

    demo: "",

    cardImages: [
      "/projects/chatapp-conversation.png"
    ],

    screenshots: [
      "/projects/chatapp-conversation.png"
    ]
  },

  {
    id: "ecommerce",
    number: "03",
    title: "E-Commerce Platform",
    subtitle: "A Java-based online shopping application",

    description:
      "A web-based e-commerce application developed using Java Servlets, JSP and JDBC. It provides a shopping workflow that allows users to browse products, manage their cart and place orders, alongside administrative product management functionality.",

    problem:
      "An online store needs to coordinate several operations, including product browsing, user authentication, shopping cart management, order creation and database persistence. Managing these operations requires a structured application that connects the user interface with server-side business logic and persistent storage.",

    solution:
      "The application implements an e-commerce workflow using Java web technologies. Servlets handle incoming requests and application logic, JSP provides dynamic web pages, JDBC communicates with the MySQL database, and session management maintains user-specific shopping information.",

    benefits: [
      "Demonstrates end-to-end development of a traditional Java web application.",
      "Connects user interactions with persistent database operations.",
      "Provides a structured workflow for shopping cart and order management.",
      "Separates customer-facing shopping functionality from administrative operations.",
      "Provides practical experience with Java Servlets, JSP and JDBC."
    ],

    features: [
      "User registration and authentication",
      "Product browsing",
      "Shopping cart management",
      "Cart session persistence",
      "Order creation and management",
      "Database-backed product information",
      "Administrative functionality",
      "Java Swing administration interface"
    ],

    implementation:
      "The application uses Java Servlets to process requests, JSP for dynamic page rendering, JDBC for database connectivity and MySQL for persistent storage. The project also includes a separate Java Swing-based administration interface.",

    technologies: [
      "Java",
      "Java Servlets",
      "JSP",
      "JDBC",
      "MySQL",
      "Apache Tomcat",
      "Java Swing"
    ],

    github:
      "https://github.com/AnanyaPT2005/ecommerce_platform",

    demo: "",

    cardImages: [
      "/projects/ecommerce-dashboard.png"
    ],

    screenshots: [
      "/projects/ecommerce-dashboard.png",
    ]
  }
];

export default projects;
