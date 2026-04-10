const sec = (id, title, type = 'theory', ref = null) => ({ id, title, type, ref });

export const courseSyllabus = [
  {
    id: 'initial',
    title: 'Secciones Iniciales',
    sections: [
      sec('welcome-overview', 'Welcome and Overview'),
      sec('welcome-overview-2', 'Learning Flow'),
      sec('how-to-complete-labs', 'How to Complete Lab Exercises')
    ]
  },
  {
    id: 'm1',
    title: 'Modulo 1: Welcome to AWS Academy Cloud Developing',
    sections: [
      sec('m1-student-guide', 'Student Guide'),
      sec('m1-part-1-objectives', 'Part 1: Course objectives and overview'),
      sec('m1-part-2-objectives', 'Part 2: Course objectives and overview'),
      sec('m1-cafe-case', 'Cafe business case introduction'),
      sec('m1-roles-cloud', 'Roles in cloud computing'),
      sec('m1-wrapup-video', 'Resumen del módulo 1', 'guide')
    ]
  },
  {
    id: 'm2',
    title: 'Modulo 2: Introduction to Developing on AWS',
    sections: [
      sec('m2-intro', 'Introduction'),
      sec('m2-student-guide', 'Student guide'),
      sec('m2-sdlc', 'Systems development lifecycle'),
      sec('m2-steps-start', 'Steps to get started developing on AWS'),
      sec('m2-cli-demo', 'Guía práctica: instalación de AWS CLI', 'guide'),
      sec('m2-sdk-1', 'Part 1: Fundamentals of working with the AWS SDKs'),
      sec('m2-sdk-2', 'Part 2: Fundamentals of working with the AWS SDKs'),
      sec('m2-q-dev', 'Introduction to Amazon Q Developer'),
      sec('lab-2-1', 'Lab 2.1: Exploring AWS CloudShell and an IDE', 'lab', 'lab_2_1'),
      sec('m2-wrapup-video', 'Resumen del módulo 2', 'guide'),
      sec('m2-knowledge-check', 'Module 2 Knowledge Check', 'quiz', 'quiz_m2')
    ]
  },
  {
    id: 'm3',
    title: 'Modulo 3: Developing Storage Solutions',
    sections: [
      sec('m3-intro', 'Introduction'),
      sec('m3-student-guide', 'Student Guide'),
      sec('m3-introducing-s3', 'Introducing Amazon S3'),
      sec('m3-creating-buckets', 'Creating S3 buckets'),
      sec('m3-objects-1', 'Part 1: Working with S3 objects'),
      sec('m3-objects-2', 'Part 2: Working with S3 objects'),
      sec('m3-protecting-data', 'Protecting data and managing access to Amazon S3 resources'),
      sec('lab-3-1', 'Lab 3.1: Working with Amazon S3', 'lab', 'lab_3_1'),
      sec('m3-wrapup-video', 'Resumen del módulo 3', 'guide'),
      sec('m3-knowledge-check', 'Module 3 Knowledge Check', 'quiz', 'quiz_m3')
    ]
  },
  {
    id: 'm4',
    title: 'Modulo 4: Securing Access to Cloud Resources',
    sections: [
      sec('m4-intro', 'Introduction'),
      sec('m4-student-guide', 'Student guide'),
      sec('m4-shared-responsibility', 'Shared responsibility model'),
      sec('m4-introducing-iam', 'Introducing IAM'),
      sec('m4-authenticating-iam', 'Authenticating with IAM'),
      sec('m4-cross-account-demo', 'Guía práctica: acceso entre cuentas a recursos AWS', 'guide'),
      sec('m4-authorizing-1', 'Part 1: Authorizing with IAM'),
      sec('m4-authorizing-2', 'Part 2: Authorizing with IAM'),
      sec('m4-wrapup-video', 'Resumen del módulo 4', 'guide'),
      sec('m4-users-groups-demo', 'Guía práctica: usuarios y grupos IAM', 'guide'),
      sec('m4-knowledge-check', 'Module 4 Knowledge Check', 'quiz', 'quiz_m4')
    ]
  },
  {
    id: 'm5',
    title: 'Modulo 5: Developing Flexible NoSQL Solutions',
    sections: [
      sec('m5-intro', 'Introduction'),
      sec('m5-student-guide', 'Student guide'),
      sec('m5-db-options', 'Introducing AWS database options'),
      sec('m5-ddb-key-concepts', 'Key concepts for DynamoDB'),
      sec('m5-partitions', 'Partitions and data distribution'),
      sec('m5-secondary-indexes', 'Secondary indexes'),
      sec('m5-throughput', 'Read/write throughput'),
      sec('m5-streams-global', 'Streams and global tables'),
      sec('m5-backup-restore', 'Backup and restore'),
      sec('m5-basic-ops-1', 'Part 1: Basic operations for DynamoDB tables'),
      sec('m5-basic-ops-2', 'Part 2: Basic operations for DynamoDB tables'),
      sec('lab-5-1', 'Lab 5.1: Working with DynamoDB', 'lab', 'lab_5_1'),
      sec('m5-wrapup-video', 'Resumen del módulo 5', 'guide'),
      sec('m5-knowledge-check', 'Module 5 Knowledge Check', 'quiz', 'quiz_m5')
    ]
  },
  {
    id: 'm6',
    title: 'Modulo 6: Developing REST APIs',
    sections: [
      sec('m6-intro', 'Introduction'),
      sec('m6-student-guide', 'Student guide'),
      sec('m6-introducing-apis', 'Introducing APIs'),
      sec('m6-api-gateway-1', 'Part 1: Introducing API Gateway'),
      sec('m6-api-gateway-2', 'Part 2: Introducing API Gateway'),
      sec('m6-creating-rest-api', 'Creating a REST API'),
      sec('m6-integrating-1', 'Part 1: Integrating with API Gateway'),
      sec('m6-integrating-2', 'Part 2: Integrating with API Gateway'),
      sec('m6-integrating-3', 'Part 3: Integrating with API Gateway'),
      sec('m6-integrating-4', 'Part 4: Integrating with API Gateway'),
      sec('m6-deploying-api', 'Deploying an API'),
      sec('m6-access-1', 'Part 1: Controlling access to a REST API'),
      sec('m6-access-2', 'Part 2: Controlling access to a REST API'),
      sec('m6-access-3', 'Part 3: Controlling access to a REST API'),
      sec('m6-access-4', 'Part 4: Controlling access to a REST API'),
      sec('m6-monitoring', 'Monitoring a REST API'),
      sec('m6-optimizing', 'Optimizing API Gateway'),
      sec('lab-6-1', 'Lab 6.1: Developing REST APIs with API Gateway', 'lab', 'lab_6_1'),
      sec('m6-wrapup-video', 'Resumen del módulo 6', 'guide'),
      sec('m6-knowledge-check', 'Module 6 Knowledge Check', 'quiz', 'quiz_m6')
    ]
  },
  {
    id: 'm7',
    title: 'Modulo 7: Developing Event-Driven Serverless Solutions',
    sections: [
      sec('m7-intro', 'Introduction'),
      sec('m7-student-guide', 'Student Guide'),
      sec('m7-serverless', 'Introducing serverless computing'),
      sec('m7-lambda', 'Introducing Lambda'),
      sec('m7-invoking', 'Invoking Lambda functions'),
      sec('m7-permissions', 'Setting permissions for Lambda'),
      sec('m7-authoring-config', 'Authoring and configuring Lambda functions'),
      sec('m7-deploying-lambda', 'Deploying Lambda functions'),
      sec('m7-monitoring', 'Monitoring and debugging tools for application developers'),
      sec('m7-xray-demo', 'Guía práctica: trazas con X-Ray y Lambda', 'guide'),
      sec('lab-7-1', 'Lab 7.1: Creating Lambda Functions Using the AWS SDK for Python', 'lab', 'lab_7_1'),
      sec('m7-wrapup-video', 'Resumen del módulo 7', 'guide'),
      sec('m7-knowledge-check', 'Module 7 Knowledge Check', 'quiz', 'quiz_m7')
    ]
  },
  {
    id: 'm8',
    title: 'Modulo 8: Introducing Containers and Container Services',
    sections: [
      sec('m8-intro', 'Introduction'),
      sec('m8-student-guide', 'Student guide'),
      sec('m8-containers', 'Introducing containers'),
      sec('m8-docker-1', 'Part 1: Introducing Docker containers'),
      sec('m8-docker-2', 'Part 2: Introducing Docker containers'),
      sec('lab-8-1', 'Lab 8.1: Migrating a Web Application to Docker Containers', 'lab', 'lab_8_1'),
      sec('m8-microservices', 'Using containers for microservices'),
      sec('m8-services-1', 'Part 1: Introducing AWS container services'),
      sec('m8-services-2', 'Part 2: Introducing AWS container services'),
      sec('m8-eb-1', 'Part 1: Deploying applications with AWS Elastic Beanstalk'),
      sec('m8-eb-2', 'Part 2: Deploying applications with AWS Elastic Beanstalk'),
      sec('lab-8-2', 'Lab 8.2: Running Containers on a Managed Service', 'lab', 'lab_8_2'),
      sec('m8-wrapup-video', 'Resumen del módulo 8', 'guide'),
      sec('m8-knowledge-check', 'Module 8 Knowledge Check', 'quiz', 'quiz_m8')
    ]
  },
  {
    id: 'm9',
    title: 'Modulo 9: Caching Information for Scalability',
    sections: [
      sec('m9-intro', 'Introduction'),
      sec('m9-student-guide', 'Student guide'),
      sec('m9-overview-1', 'Part 1: Caching overview'),
      sec('m9-overview-2', 'Part 2: Caching overview'),
      sec('m9-elasticache-1', 'Part 1: Caching with ElastiCache'),
      sec('m9-elasticache-2', 'Part 2: Caching with ElastiCache'),
      sec('lab-9-1', 'Lab 9.1: Caching Application Data with ElastiCache', 'lab', 'lab_9_1'),
      sec('m9-cloudfront-1', 'Part 1: Caching with CloudFront'),
      sec('m9-cloudfront-2', 'Part 2: Caching with CloudFront'),
      sec('m9-cloudfront-3', 'Part 3: Caching with CloudFront'),
      sec('m9-cloudfront-4', 'Part 4: Caching with CloudFront'),
      sec('m9-strategies', 'Caching strategies'),
      sec('lab-9-2', 'Lab 9.2: Implementing CloudFront for Caching and Application Security', 'lab', 'lab_9_2'),
      sec('m9-wrapup-video', 'Resumen del módulo 9', 'guide'),
      sec('m9-knowledge-check', 'Module 9 Knowledge Check', 'quiz', 'quiz_m9')
    ]
  },
  {
    id: 'm10',
    title: 'Modulo 10: Developing with Messaging Services',
    sections: [
      sec('m10-intro', 'Introduction'),
      sec('m10-student-guide', 'Student guide'),
      sec('m10-async-1', 'Part 1: Processing requests asynchronously'),
      sec('m10-async-2', 'Part 2: Processing requests asynchronously'),
      sec('m10-introducing-sqs', 'Introducing Amazon SQS'),
      sec('m10-sqs-msg-1', 'Part 1: Working with Amazon SQS messages'),
      sec('m10-sqs-msg-2', 'Part 2: Working with Amazon SQS messages'),
      sec('m10-sqs-config-1', 'Part 1: Configuring Amazon SQS queues'),
      sec('m10-sqs-config-2', 'Part 2: Configuring Amazon SQS queues'),
      sec('m10-introducing-sns', 'Introducing Amazon SNS'),
      sec('m10-developing-sns', 'Developing with Amazon SNS'),
      sec('m10-messaging-demo', 'Guía práctica: mensajería con Amazon SNS y Amazon SQS', 'guide'),
      sec('m10-kinesis-1', 'Part 1: Introducing Amazon Kinesis Data Streams'),
      sec('m10-kinesis-2', 'Part 2: Introducing Amazon Kinesis Data Streams'),
      sec('lab-10-1', 'Lab 10.1: Implementing a Messaging System Using Amazon SNS and Amazon SQS', 'lab', 'lab_10_1'),
      sec('m10-wrapup-video', 'Resumen del módulo 10', 'guide'),
      sec('m10-knowledge-check', 'Module 10 Knowledge Check', 'quiz', 'quiz_m10')
    ]
  },
  {
    id: 'm11',
    title: 'Modulo 11: Defining Workflows to Orchestrate Functions',
    sections: [
      sec('m11-intro', 'Introduction'),
      sec('m11-student-guide', 'Student Guide'),
      sec('m11-coordinating', 'Coordinating tasks in distributed applications'),
      sec('m11-introducing-stepfunctions', 'Introducing Step Functions'),
      sec('m11-state-types', 'State types'),
      sec('m11-use-cases', 'Step Functions use cases'),
      sec('m11-api', 'Step Functions API'),
      sec('m11-demo-calculators', 'Guía práctica: flujo simple con Step Functions', 'guide'),
      sec('lab-11-1', 'Lab 11.1: Orchestrating Serverless Functions with Step Functions', 'lab', 'lab_11_1'),
      sec('m11-wrapup-video', 'Resumen del módulo 11', 'guide'),
      sec('m11-knowledge-check', 'Module 11 Knowledge Check', 'quiz', 'quiz_m11')
    ]
  },
  {
    id: 'm12',
    title: 'Modulo 12: Developing Secure Applications on AWS',
    sections: [
      sec('m12-intro', 'Introduction'),
      sec('m12-student-guide', 'Student Guide'),
      sec('m12-securing-network', 'Securing network connections'),
      sec('m12-sts-1', 'Part 1: Authenticating with AWS Security Token Service (AWS STS)'),
      sec('m12-sts-2', 'Part 2: Authenticating with AWS Security Token Service (AWS STS)'),
      sec('m12-cognito-1', 'Part 1: Authenticating with Amazon Cognito'),
      sec('m12-cognito-2', 'Part 2: Authenticating with Amazon Cognito'),
      sec('lab-12-1', 'Lab 12.1: Implementing Application Authentication Using Amazon Cognito', 'lab', 'lab_12_1'),
      sec('m12-wrapup-video', 'Resumen del módulo 12', 'guide'),
      sec('m12-knowledge-check', 'Module 12 Knowledge Check', 'quiz', 'quiz_m12')
    ]
  },
  {
    id: 'm13',
    title: 'Modulo 13: Automating Deployment Using CI/CD Pipelines',
    sections: [
      sec('m13-intro', 'Introduction'),
      sec('m13-student-guide', 'Student Guide'),
      sec('m13-devops', 'Introducing DevOps'),
      sec('m13-code-services', 'Using AWS code services for continuous integration and continuous delivery (CI/CD)'),
      sec('m13-cloudformation', 'Deploying applications with AWS CloudFormation'),
      sec('m13-sam', 'Deploying applications with the AWS Serverless Application Model (AWS SAM)'),
      sec('lab-13-1', 'Lab 13.1: Automating Application Deployment Using a CI/CD Pipeline', 'lab', 'lab_13_1'),
      sec('m13-wrapup-video', 'Resumen del módulo 13', 'guide'),
      sec('m13-knowledge-check', 'Module 13 Knowledge Check', 'quiz', 'quiz_m13')
    ]
  },
  {
    id: 'm14',
    title: 'Modulo 14: Bridging to Certification',
    sections: [
      sec('m14-student-guide', 'Student Guide'),
      sec('m14-certs', 'Certifications and Resources'),
      sec('m14-more-resources', 'Additional Certification Resources'),
      sec('m14-preparation', 'Certification Preparation')
    ]
  },
  {
    id: 'final',
    title: 'Secciones Finales',
    sections: [
      sec('sandbox', 'Sandbox'),
      sec('course-resources', 'Course Resources'),
      sec('feedback', 'Feedback')
    ]
  }
];
