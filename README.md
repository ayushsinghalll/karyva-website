# KARYVA website

Angular 22 frontend and Spring Boot 4.2 (Java 21) backend with a contact form.

## Status
- Angular: built and its 2 tests passed.
- Spring Boot: NOT compiled or run yet. Run `mvn test` in `backend` first.
- The `prod` profile (single jar) has not been run yet.

## Install first
- JDK 21
- Maven 3.9+
- Node.js 22.23 or newer 22.x (includes npm)

## Run on your computer
Terminal 1:

    cd backend
    mvn spring-boot:run

Terminal 2:

    cd frontend
    npm ci
    npm start

Open http://localhost:4200

## Build one deployable file

    cd frontend && npm ci && cd ../backend
    mvn -Pprod clean package
    java -jar target/website-1.0.0.jar

Open http://localhost:8080

## Before going live
1. Add your email and LinkedIn link in `frontend/src/app/site.config.ts`.
2. Set email alerts with environment variables: `MAIL_TO`, `MAIL_FROM`, `SPRING_MAIL_HOST`,
   `SPRING_MAIL_PORT`, `SPRING_MAIL_USERNAME`, `SPRING_MAIL_PASSWORD`.
   Without them, enquiries are only saved in the database.
3. Review the privacy page and the security statements. Keep only what you really do.
4. Host on a server that runs Java, with HTTPS and your domain. Back up the `data` folder,
   or switch to MySQL or PostgreSQL.

## Plugins and libraries

### Already in the project
| Name | Purpose |
|---|---|
| spring-boot-maven-plugin | Runs the app and builds the jar |
| frontend-maven-plugin (prod) | Builds Angular during the Maven build |
| maven-resources-plugin (prod) | Copies Angular files into the jar |
| spring-boot-starter-webmvc | REST API |
| spring-boot-starter-validation | Checks form input |
| spring-boot-starter-data-jpa + H2 | Saves enquiries |
| spring-boot-starter-mail | Email alerts |
| spring-boot-starter-actuator | Health check at /actuator/health |
| spring-boot-starter-webmvc-test | Backend tests |
| @angular/router, forms, common/http | Pages, contact form, API calls |
| @fontsource (Archivo, IBM Plex Mono) | Fonts served from your own site |

### Editor plugins (VS Code)
- Angular Language Service
- Extension Pack for Java
- Spring Boot Extension Pack
- Prettier

In IntelliJ IDEA, check the Angular and Spring support in your edition.

### Optional, add later
| Name | Purpose |
|---|---|
| @angular/ssr | Prerendering for better search ranking |
| flyway (spring-boot-starter-flyway) | Database version control |
| spring-boot-starter-security | Needed if you add an admin page |
| jacoco-maven-plugin | Test coverage report |

## Put it online (Render, using the Dockerfile)
The Dockerfile has not been run yet.

1. Create a GitHub repository (private is fine) and upload the contents of this folder,
   so that `Dockerfile` is at the top level.
2. On render.com choose New > Web Service, connect the repository, and select Docker.
3. For a real business site choose a paid instance and add a disk mounted at `/app/data`.
4. Add the environment variables `MAIL_TO`, `MAIL_FROM`, `SPRING_MAIL_HOST`,
   `SPRING_MAIL_PORT` (587), `SPRING_MAIL_USERNAME`, `SPRING_MAIL_PASSWORD`.
5. Deploy. The first build also runs the backend tests; if it fails, copy the log.
6. Add your domain under Settings > Custom Domains and follow the DNS instructions.

A free Render instance is only for a demo: it sleeps after 15 minutes without visitors,
loses the saved enquiries on restart, and blocks email (SMTP) ports.
