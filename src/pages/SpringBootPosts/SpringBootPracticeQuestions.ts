export type SpringBootPracticeQuestion = {
  question: string;
  answer: string;
};

export const SpringBootPracticeQuestions: Record<
  number,
  SpringBootPracticeQuestion[]
> = {
  1: [
    {
      question: "What problem does Spring Boot solve?",
      answer:
        "Spring Boot reduces Spring configuration by providing auto-configuration, starter dependencies, embedded servers, and production-ready defaults.",
    },
  ],
  2: [
    {
      question: "What is a Spring Boot starter?",
      answer:
        "A starter is a dependency bundle that brings the libraries commonly required for a feature, such as web or data access, with compatible versions.",
    },
  ],
  76: [
    {
      question:
        "What is the difference between @Controller and @RestController?",
      answer:
        "@Controller usually returns a view, while @RestController combines @Controller and @ResponseBody so methods return response data directly.",
    },
  ],
  81: [
    {
      question: "What is dependency injection in Spring?",
      answer:
        "Dependency injection means Spring creates required objects and provides them to a class instead of the class constructing those dependencies itself.",
    },
  ],
  82: [
    {
      question: "Why is constructor injection recommended?",
      answer:
        "Constructor injection makes dependencies explicit, supports immutable fields, improves testability, and prevents partially initialized objects.",
    },
  ],
  83: [
    {
      question: "What is the purpose of @Service?",
      answer:
        "@Service marks a class as a service-layer Spring bean where business logic is commonly implemented.",
    },
  ],
  84: [
    {
      question: "What is the purpose of @Repository?",
      answer:
        "@Repository marks a persistence component and enables Spring's database exception translation for supported data access exceptions.",
    },
  ],
  85: [
    {
      question: "What does @Autowired do?",
      answer:
        "@Autowired asks Spring to resolve and inject a matching bean into a constructor, field, or setter.",
    },
  ],
  86: [
    {
      question: "What is Spring Boot Actuator?",
      answer:
        "Actuator provides production endpoints for monitoring and managing an application, including health, metrics, and environment information.",
    },
  ],
  87: [
    {
      question: "What is Spring Boot auto-configuration?",
      answer:
        "Auto-configuration conditionally configures beans based on the classpath, existing beans, and application properties.",
    },
  ],
  88: [
    {
      question: "What does @SpringBootApplication include?",
      answer:
        "It combines @Configuration, @EnableAutoConfiguration, and @ComponentScan.",
    },
  ],
  89: [
    {
      question: "How are profiles used in Spring Boot?",
      answer:
        "Profiles activate environment-specific beans and configuration, such as separate settings for development, testing, and production.",
    },
  ],
  90: [
    {
      question: "How do you read custom configuration in Spring Boot?",
      answer:
        "Use @Value for individual properties or @ConfigurationProperties for type-safe groups of related properties.",
    },
  ],
  91: [
    {
      question: "How should REST exceptions be handled globally?",
      answer:
        "Use @ControllerAdvice with @ExceptionHandler methods to return consistent error responses across controllers.",
    },
  ],
  92: [
    {
      question: "What is the purpose of ResponseEntity?",
      answer:
        "ResponseEntity lets a controller control the HTTP status, headers, and response body explicitly.",
    },
  ],
  93: [
    {
      question: "What is the difference between PUT and PATCH?",
      answer:
        "PUT generally replaces a resource representation, while PATCH applies a partial update to an existing resource.",
    },
  ],
  94: [
    {
      question: "How does validation work in a Spring Boot REST API?",
      answer:
        "Add Bean Validation annotations to request models and use @Valid or @Validated so invalid input is rejected consistently.",
    },
  ],
  95: [
    {
      question: "What is the N+1 query problem?",
      answer:
        "It occurs when one query loads parent records and an additional query runs for each parent, causing poor database performance.",
    },
  ],
  96: [
    {
      question: "What is the difference between lazy and eager loading?",
      answer:
        "Lazy loading fetches related data when accessed, while eager loading fetches it immediately with the owning entity.",
    },
  ],
  97: [
    {
      question: "What does @Transactional provide?",
      answer:
        "It defines a transaction boundary so related database operations can commit together or roll back when an error occurs.",
    },
  ],
  98: [
    {
      question: "What is Spring Security used for?",
      answer:
        "Spring Security provides authentication, authorization, protection against common attacks, and security integration for Spring applications.",
    },
  ],
  99: [
    {
      question:
        "What is the difference between authentication and authorization?",
      answer:
        "Authentication verifies who a user is, while authorization decides what that authenticated user is allowed to access.",
    },
  ],
  100: [
    {
      question: "How can a Spring Boot application be made production-ready?",
      answer:
        "Use externalized configuration, Actuator health checks, structured logging, metrics, secure secrets, graceful shutdown, and monitoring.",
    },
  ],
  101: [
    {
      question: "What is a service layer in a Spring application?",
      answer:
        "The service layer contains business rules and coordinates repositories or other services independently of web concerns.",
    },
  ],
  102: [
    {
      question: "Why use DTOs in REST APIs?",
      answer:
        "DTOs define a stable API contract, prevent exposing persistence entities directly, and allow request and response shapes to differ.",
    },
  ],
  103: [
    {
      question: "How should database transactions be tested?",
      answer:
        "Test both successful commits and failure rollbacks using an isolated test database or transaction-aware test setup.",
    },
  ],
  104: [
    {
      question: "What is optimistic locking?",
      answer:
        "Optimistic locking detects conflicting updates using a version value and rejects a stale update instead of silently overwriting newer data.",
    },
  ],
  105: [
    {
      question: "What is caching in Spring Boot?",
      answer:
        "Caching stores frequently used results so repeated requests can avoid expensive computation or database calls.",
    },
  ],
  106: [
    {
      question: "How can a Spring Boot application call another service?",
      answer:
        "It can use clients such as RestClient, WebClient, or an HTTP client abstraction with timeouts, retries, and error handling.",
    },
  ],
  107: [
    {
      question: "What is the purpose of integration testing?",
      answer:
        "Integration tests verify that multiple application parts work together, such as controllers, services, repositories, and a database.",
    },
  ],
  108: [
    {
      question: "How should logs be written in a Spring Boot application?",
      answer:
        "Use structured logging with useful context, appropriate levels, and no passwords, tokens, or other sensitive information.",
    },
  ],
  109: [
    {
      question: "How can Spring Boot API performance be improved?",
      answer:
        "Optimize database queries, use pagination, configure connection pools, cache carefully, reduce payload size, and measure before tuning.",
    },
  ],
  110: [
    {
      question:
        "What should be checked before deploying a Spring Boot service?",
      answer:
        "Check configuration, secrets, database migrations, health endpoints, logging, security, resource limits, tests, and rollback readiness.",
    },
  ],
  111: [
    {
      question:
        "What does CRUD stand for, and which HTTP methods commonly implement it?",
      answer:
        "CRUD means Create, Read, Update, and Delete. REST APIs commonly map these operations to POST, GET, PUT, and DELETE respectively.",
    },
    {
      question: "What role does JpaRepository play in CRUD operations?",
      answer:
        "JpaRepository provides ready-to-use persistence methods such as save, findById, findAll, and deleteById, so an application does not need to implement basic database operations itself.",
    },
  ],
  112: [
    {
      question: "What are Spring Data JPA finder methods?",
      answer:
        "Finder methods are repository methods whose names describe the query. Spring Data JPA parses the method name and derives the query automatically, for example findByNameContaining(String name).",
    },
    {
      question: "How can a finder method combine multiple conditions?",
      answer:
        "Use supported keywords such as And and Or in the method name, for example findByNameAndPrice or findByNameOrPrice.",
    },
  ],
  113: [
    {
      question:
        "How do you define a custom query in a Spring Data JPA repository?",
      answer:
        "Use the @Query annotation on a repository method. By default, the query is JPQL; set nativeQuery = true when the query should be database SQL.",
    },
    {
      question: "What annotations are needed for a repository update query?",
      answer:
        "Use @Modifying with @Query for an update or delete query, and execute it within an appropriate transaction.",
    },
  ],
  114: [
    {
      question: "What is JPQL, and what does it query?",
      answer:
        "JPQL is the Java Persistence Query Language. It queries JPA entity types and their fields rather than database tables and columns.",
    },
    {
      question: "Who translates JPQL into database SQL?",
      answer:
        "The JPA provider, such as Hibernate, translates JPQL into SQL appropriate for the configured database.",
    },
  ],
  115: [
    {
      question: "How do you declare a native query in Spring Data JPA?",
      answer:
        "Use @Query with nativeQuery = true. The query is then written in the database's SQL dialect and refers to table and column names.",
    },
    {
      question: "When should a native query be preferred over JPQL?",
      answer:
        "Use one when database-specific features, complex SQL, or a database-specific optimization is required. Prefer JPQL when its entity-based abstraction is sufficient.",
    },
  ],
  116: [
    {
      question: "How does Spring Data JPA pagination work?",
      answer:
        "Pass a Pageable value containing the zero-based page number, page size, and optional sort order to a repository method. The database returns only the requested slice of records.",
    },
    {
      question: "What extra information does Page provide compared with List?",
      answer:
        "Page contains the retrieved records plus pagination metadata, such as the total number of elements and total pages. List contains only the records returned for that query.",
    },
  ],
  117: [
    {
      question: "How can results be sorted with Spring Data JPA?",
      answer:
        'Pass a Sort value, such as Sort.by("price").descending(), or include sort information in a Pageable value.',
    },
    {
      question: "Can pagination and sorting be combined?",
      answer:
        "Yes. Pageable can include both page information and one or more sort orders, allowing the repository to return a sorted page of results.",
    },
  ],
  118: [
    {
      question:
        "What problem does the Spring Data JPA Specification API solve?",
      answer:
        "Specifications represent reusable, composable Criteria API predicates and are useful for queries with optional or dynamic filters.",
    },
    {
      question:
        "What is required to run Specification queries from a repository?",
      answer:
        "The repository should extend JpaSpecificationExecutor<EntityType>. Specifications can then be combined with and(), or(), and not(), and used with pagination through findAll(specification, pageable).",
    },
  ],
  119: [
    {
      question: "What does @OneToOne represent in JPA?",
      answer:
        "It maps a relationship where one entity record is associated with one record in another entity, such as a user and a profile.",
    },
    {
      question: "What are the owning side and mappedBy used for?",
      answer:
        "The owning side defines and manages the relationship, commonly through @JoinColumn. The inverse side uses mappedBy to refer to the owning entity's relationship property.",
    },
  ],
  120: [
    {
      question:
        "What does @OneToMany represent, and where is its foreign key usually stored?",
      answer:
        "It represents one parent associated with multiple child entities. In a relational model, the foreign key is normally stored in the child, or many-side, table.",
    },
    {
      question:
        "What does mappedBy mean in a bidirectional @OneToMany mapping?",
      answer:
        "It marks the inverse side and names the relationship property on the child entity that owns and manages the foreign key mapping.",
    },
  ],
  121: [
    {
      question: "What does @ManyToOne represent in JPA?",
      answer:
        "It represents multiple instances of one entity associated with a single instance of another, such as many orders belonging to one customer.",
    },
    {
      question: "Why is the @ManyToOne side commonly the owning side?",
      answer:
        "The many-side table usually contains the foreign key. Its relationship field, often configured with @JoinColumn, therefore controls the database relationship.",
    },
  ],
  122: [
    {
      question:
        "How is a @ManyToMany relationship represented in a relational database?",
      answer:
        "It is represented with an intermediate join table containing foreign keys to both related tables. @JoinTable can configure the table and its join columns.",
    },
    {
      question:
        "Why should CascadeType.REMOVE be used carefully with @ManyToMany?",
      answer:
        "Related records can be shared by multiple parent entities. Cascading a removal may delete a shared record that is still needed elsewhere.",
    },
  ],
  123: [
    {
      question: "What do JPA cascade types control?",
      answer:
        "They control whether persistence operations on a parent entity, such as persist, merge, or remove, are propagated to related entities.",
    },
    {
      question: "When is CascadeType.REMOVE appropriate?",
      answer:
        "Use it only when the child entity's lifecycle is truly owned by the parent and the child should not remain after the parent is deleted.",
    },
  ],
  124: [
    {
      question: "What is the difference between LAZY and EAGER fetching?",
      answer:
        "LAZY fetching loads related data when it is accessed; EAGER fetching loads it immediately with the owning entity.",
    },
    {
      question:
        "What are the JPA default fetch types for common relationships?",
      answer:
        "@ManyToOne and @OneToOne default to EAGER, while @OneToMany and @ManyToMany default to LAZY. Choose fetching based on the use case and fetch required data deliberately.",
    },
  ],
  125: [
    {
      question: "When does LazyInitializationException occur?",
      answer:
        "It occurs when code accesses an uninitialized lazy relationship after the Hibernate persistence context or session that could load it has closed.",
    },
    {
      question:
        "What are safer alternatives to changing a lazy relationship to EAGER?",
      answer:
        "Fetch the data needed for the specific use case with a JOIN FETCH query, @EntityGraph, DTO projection, or a correctly scoped transaction. Changing to EAGER globally can load unnecessary data.",
    },
  ],
  126: [
    {
      question: "What is the N+1 query problem?",
      answer:
        "One query loads a set of parent records, then accessing related data triggers an additional query for each parent, resulting in one plus N queries.",
    },
    {
      question: "How can you identify and reduce N+1 queries?",
      answer:
        "Inspect generated SQL or query metrics for repeated queries. Depending on the use case, use JOIN FETCH, @EntityGraph, DTO projections, or batch fetching.",
    },
  ],
  127: [
    {
      question: "What does @Transactional provide for JPA operations?",
      answer:
        "It defines a transaction boundary so related database operations can commit together or roll back on failure. It is commonly placed on service-layer methods that coordinate repository work.",
    },
    {
      question: "What is Hibernate dirty checking?",
      answer:
        "Within an active persistence context and transaction, Hibernate tracks managed entities and detects changes. It synchronizes those changes with the database during flush or commit without requiring an explicit save call for every update.",
    },
  ],
  128: [
    {
      question: "What is the purpose of @LastModifiedDate?",
      answer:
        "It automatically records when an audited entity was most recently changed, avoiding manual timestamp updates.",
    },
  ],
  129: [
    {
      question: "How does @Version prevent lost updates?",
      answer:
        "Hibernate includes the version value in the update condition and increments it after a successful update. If another transaction has changed the row, the stale version matches no row and the update is rejected.",
    },
  ],
  130: [
    {
      question: "What is a risk of holding a pessimistic lock for too long?",
      answer:
        "Long-held locks reduce throughput and can cause blocked requests, lock timeouts, or deadlocks.",
    },
  ],
  131: [
    {
      question: "What does EntityManager.merge() return?",
      answer:
        "It returns a managed instance containing the detached object's state. The object passed to merge remains detached.",
    },
  ],
  132: [
    {
      question: "Does EntityManager.flush() commit a transaction?",
      answer:
        "No. flush synchronizes pending persistence-context changes to the database, while commit completes the transaction and makes those changes permanent.",
    },
  ],
  133: [
    {
      question: "Why does dirty checking require a managed entity?",
      answer:
        "Hibernate tracks changes for entities associated with the active persistence context. Detached entities are no longer tracked, so their changes are not automatically synchronized.",
    },
  ],
  134: [
    {
      question: "What is the identity-map behavior of the first-level cache?",
      answer:
        "Within one persistence context, loading the same entity type and ID returns the same managed object instance rather than creating another instance or repeating the lookup.",
    },
  ],
  135: [
    {
      question:
        "What must be considered when enabling Hibernate's second-level cache?",
      answer:
        "Choose and configure a cache provider, select suitable concurrency strategies, and ensure cached data remains consistent with database updates.",
    },
  ],
  136: [
    {
      question: "What does Hibernate's Action Queue do?",
      answer:
        "It holds pending entity inserts, updates, and deletes and orders them for execution when the persistence context is flushed.",
    },
  ],
  137: [
    {
      question: "When are DTO projections useful for query optimization?",
      answer:
        "They are useful when a use case needs only selected fields, reducing unnecessary entity loading, database I/O, and memory use.",
    },
  ],
  138: [
    {
      question:
        "Why should a batch job periodically clear the persistence context?",
      answer:
        "Clearing detaches managed entities and releases first-level-cache memory, helping prevent memory growth when processing large datasets.",
    },
  ],
  139: [
    {
      question: "Why should uploaded files not be stored in a public web root?",
      answer:
        "Keeping uploads outside the public web root reduces the chance that untrusted files can be accessed or executed directly. Validate files and serve them through controlled access instead.",
    },
  ],
  140: [
    {
      question:
        "Which layer should coordinate business rules across repositories?",
      answer:
        "The service layer coordinates repositories and applies business rules, keeping controllers focused on HTTP concerns and repositories focused on persistence.",
    },
  ],
  141: [
    {
      question: "What is the purpose of a PasswordEncoder?",
      answer:
        "It securely hashes passwords for storage and verifies submitted passwords against stored hashes without keeping plaintext passwords.",
    },
  ],
  142: [
    {
      question: "What is the difference between HTTP 401 and 403?",
      answer:
        "HTTP 401 indicates that authentication is missing or invalid. HTTP 403 indicates the user is authenticated but lacks permission for the requested resource.",
    },
  ],
  143: [
    {
      question:
        "What is the role of AuthenticationProvider in Spring Security?",
      answer:
        "An AuthenticationProvider validates a particular kind of authentication request, such as checking user credentials through a UserDetailsService and PasswordEncoder.",
    },
  ],
  144: [
    {
      question:
        "How can an application replace Spring Security's generated default user?",
      answer:
        "Configure an application-specific user store, such as a UserDetailsService backed by a database, or define explicit in-memory users for a development setup.",
    },
    {
      question: "What should a custom SecurityFilterChain configure?",
      answer:
        "It should define which requests are public or protected and configure the authentication mechanisms and security protections required by the application.",
    },
  ],
  145: [
    {
      question:
        "What information does a Spring Security UserDetails object provide?",
      answer:
        "It supplies the username, encoded password, granted authorities, and account status flags that Spring Security needs during authentication and authorization.",
    },
    {
      question:
        "What should loadUserByUsername do when no matching user exists?",
      answer:
        "It should throw UsernameNotFoundException so the authentication provider can reject the login attempt.",
    },
  ],
  146: [
    {
      question:
        "How should an application check a raw password against a stored BCrypt hash?",
      answer:
        "Call PasswordEncoder.matches(rawPassword, encodedPassword). Do not encode the raw password again and compare strings, because BCrypt uses a new salt for each encoding.",
    },
    {
      question: "Why is BCrypt's work factor configurable?",
      answer:
        "It controls the computational cost of hashing. A higher cost makes password guessing more expensive, but should be tuned so legitimate authentication remains acceptably responsive.",
    },
  ],
  147: [
    {
      question:
        "How should passwords be handled during registration and login with BCryptPasswordEncoder?",
      answer:
        "During registration, encode the raw password with `encode()` before storing it. During login, pass the raw password and stored hash to `matches()` to verify the credentials.",
    },
    {
      question:
        "Why should BCrypt hashes not be compared with String.equals()?",
      answer:
        "BCrypt uses a unique salt for each hash, so encoding the same password again produces a different string. `matches()` verifies the raw password against the salt and hash already stored.",
    },
  ],
  148: [
    {
      question:
        "What is the request flow through Spring Security's filter chain?",
      answer:
        "A request passes from the servlet container through `DelegatingFilterProxy` to `FilterChainProxy`, which selects a matching `SecurityFilterChain` and applies its filters before the request can reach the controller.",
    },
    {
      question:
        "How does Spring Security select a SecurityFilterChain for a request?",
      answer:
        "`FilterChainProxy` evaluates the configured request matchers of the registered `SecurityFilterChain` beans and uses the first matching chain.",
    },
  ],
  149: [
    {
      question:
        "Why should specific request authorization rules come before anyRequest().authenticated()?",
      answer:
        "Authorization rules are evaluated in declaration order. Put specific matchers, such as public or admin paths, before the catch-all rule so they can be applied as intended.",
    },
    {
      question:
        "When is disabling CSRF protection appropriate, and is CORS a replacement for it?",
      answer:
        "CSRF is generally kept enabled for cookie-based browser sessions. It may be disabled for a stateless API using a non-cookie token design, after considering the threat model. CORS controls cross-origin browser access and does not replace CSRF protection or authentication.",
    },
  ],
  150: [
    {
      question: "What is form-based authentication in Spring Security?",
      answer:
        "It is a login flow where the user submits credentials through a form and Spring Security authenticates them and manages the session or redirects.",
    },
    {
      question: "Why do we configure defaultSuccessUrl() in form login?",
      answer:
        "It sends the user to a chosen page after successful authentication, making the login flow consistent and user-friendly.",
    },
  ],
  151: [
    {
      question: "What is HTTP Basic Authentication?",
      answer:
        "It is a simple protocol-based authentication method where the browser sends a username and password in the Authorization header, typically using Base64 encoding.",
    },
    {
      question: "Why must HTTPS be used with Basic Authentication?",
      answer:
        "Base64 is reversible and not encrypted, so credentials must be protected in transit with HTTPS to prevent interception.",
    },
  ],
  152: [
    {
      question: "What is JWT in Spring Boot?",
      answer:
        "JWT is a compact, signed token format used to carry claims about a user and allow stateless authentication for API requests.",
    },
    {
      question: "What is the purpose of a Bearer token?",
      answer:
        "A Bearer token is sent in the Authorization header so the server can validate who the caller is and authorize access to protected endpoints.",
    },
  ],
  153: [
    {
      question: "What are the three parts of a JWT?",
      answer:
        "Header, payload, and signature. The header tells the algorithm, the payload contains claims, and the signature verifies integrity.",
    },
    {
      question: "Why should sensitive values not be stored in a JWT payload?",
      answer:
        "JWT payloads are encoded, not encrypted, so anyone with the token can decode them. Sensitive data should be kept out of the token.",
    },
  ],
  154: [
    {
      question: "What is the standard JWT authentication flow?",
      answer:
        "The client logs in, the backend validates the credentials, returns a signed JWT, and the client sends that token in the Authorization header for each protected request.",
    },
    {
      question: "What happens when a JWT is expired or invalid?",
      answer:
        "The request is rejected with a 401 Unauthorized response and the client must re-authenticate or refresh the token.",
    },
  ],
  155: [
    {
      question: "How is a JWT generated in Spring Boot?",
      answer:
        "A service builds a token with Jwts.builder(), sets claims such as subject and expiration, signs it with a secret key, and compacts it into a JWT string.",
    },
    {
      question: "Why do we set an expiration time on JWTs?",
      answer:
        "Expiration limits how long a stolen or leaked token remains usable and reduces the risk of long-lived impersonation.",
    },
  ],
  156: [
    {
      question: "What is JWT validation?",
      answer:
        "It is the process of verifying a token's signature, expiry, structure, and claims before allowing access to protected APIs.",
    },
    {
      question: "Why do we use OncePerRequestFilter for JWT validation?",
      answer:
        "It ensures the authentication filter runs once per request, preventing duplicate validation and duplicate security context setup.",
    },
  ],
  157: [
    {
      question: "What is stateless authentication?",
      answer:
        "It means the server does not store an HTTP session for the user; instead, each request carries a token that the server validates independently.",
    },
    {
      question: "What does SessionCreationPolicy.STATELESS do?",
      answer:
        "It tells Spring Security not to create or store server-side sessions for authentication state, which is common in JWT-based REST APIs.",
    },
  ],
  158: [
    {
      question: "What is role-based access control?",
      answer:
        "RBAC grants permissions based on roles such as USER, ADMIN, or MANAGER, so access rules can be configured at a broad but controlled level.",
    },
    {
      question: "What is the difference between hasRole and hasAuthority?",
      answer:
        "hasRole adds the ROLE_ prefix automatically, while hasAuthority checks the exact authority string as given.",
    },
  ],
  159: [
    {
      question: "What is method-level security?",
      answer:
        "It restricts access to specific methods based on role or authority rules, providing fine-grained authorization beyond route-level checks.",
    },
    {
      question: "What does @EnableMethodSecurity do?",
      answer:
        "It enables annotation-based method security such as @PreAuthorize and @PostAuthorize for service or controller methods.",
    },
  ],
  160: [
    {
      question: "What is CSRF in Spring Security?",
      answer:
        "CSRF is a cross-site request forgery attack where a malicious site tricks a user’s browser into sending a state-changing request to a trusted application.",
    },
    {
      question: "When should CSRF protection be disabled?",
      answer:
        "Only for fully stateless APIs that do not use browser cookies and rely on explicit headers such as Authorization bearer tokens for authentication.",
    },
  ],
  161: [
    {
      question: "What is CORS in a Spring Boot application?",
      answer:
        "CORS is a browser mechanism that allows or blocks cross-origin API requests from one origin to another, such as a React frontend calling a Spring Boot backend.",
    },
    {
      question: "Why is CORS configuration needed for React and Spring Boot?",
      answer:
        "They often run on different ports or domains, so the browser blocks cross-origin requests unless the backend explicitly allows the frontend origin.",
    },
  ],
  162: [
    {
      question: "What is OAuth 2.0?",
      answer:
        "OAuth 2.0 is an authorization framework that lets an app access protected resources on behalf of a user without directly handling the user's password.",
    },
    {
      question: "What is the difference between OAuth 2.0 and OIDC?",
      answer:
        "OAuth 2.0 focuses on authorization and delegated access, while OpenID Connect adds identity and user authentication information on top of that model.",
    },
  ],
  163: [
    {
      question: "What is social login in Spring Boot?",
      answer:
        "Social login lets users sign in with an existing external provider such as Google or GitHub instead of creating a separate account for your app.",
    },
    {
      question: "What is the default Google callback URL in Spring Security?",
      answer:
        "It is /login/oauth2/code/google, which is the endpoint used by the provider to send the authorization result back to the app.",
    },
  ],
  164: [
    {
      question: "What is session management in Spring Boot?",
      answer:
        "It is the process of tracking a user's authenticated state across multiple HTTP requests so the app can remember login state and user context.",
    },
    {
      question: "What is the role of a session ID?",
      answer:
        "The session ID identifies the user's server-side session and is usually stored in a cookie that the browser sends with subsequent requests.",
    },
  ],
  165: [
    {
      question: "Why should passwords never be stored in plain text?",
      answer:
        "A database breach could expose every user password, allowing attackers to reuse the same credentials on other systems. Hashing prevents direct recovery of plaintext passwords.",
    },
    {
      question: "Why is HTTPS required in production?",
      answer:
        "HTTPS encrypts traffic in transit, protecting tokens, passwords, and other sensitive information from interception or tampering.",
    },
  ],
  166: [
    {
      question: "What is a refresh token?",
      answer:
        "A refresh token is a longer-lived credential used to get a new access token without making the user log in again when the current access token expires.",
    },
    {
      question: "What is refresh token rotation?",
      answer:
        "It means issuing a new refresh token after each refresh and invalidating the old one so stolen tokens are less useful and reuse can be detected.",
    },
  ],
  167: [
    {
      question:
        "What is the difference between an access token and a refresh token?",
      answer:
        "An access token is short-lived and used for protected API calls, while a refresh token is longer-lived and used only to request a new access token.",
    },
    {
      question: "Why should refresh tokens be stored securely?",
      answer:
        "If a refresh token is stolen, an attacker may keep renewing access tokens and impersonate the user, so they need secure storage and revocation support.",
    },
  ],
  168: [
    {
      question: "Why is Spring Security important for securing REST APIs?",
      answer:
        "Spring Security provides authentication and authorization, protects against common web vulnerabilities, and helps enforce rules such as login requirements, role restrictions, and secure request handling.",
    },
    {
      question: "How do JWT and BCrypt improve API security?",
      answer:
        "JWT enables stateless authentication by issuing signed tokens for protected API requests, while BCrypt securely hashes passwords before storing them so passwords are not exposed if the database is compromised.",
    },
  ],
  169: [
    {
      question: "What should Spring Security tests verify for a protected endpoint?",
      answer:
        "Verify that unauthenticated requests are rejected, authenticated users with the required authority can access it, and users without that authority are forbidden.",
    },
    {
      question: "How can MockMvc test authorization rules?",
      answer:
        "Use Spring Security Test request post-processors such as `user()` or `jwt()` to simulate authenticated requests, then assert the expected HTTP status and response.",
    },
    {
      question: "Why should security tests check API responses for passwords?",
      answer:
        "They help ensure credentials and password hashes are never serialized or returned to clients, even when registration or user-detail endpoints succeed.",
    },
  ],
  170: [
    {
      question: "Which endpoints are commonly public in a JWT-secured API?",
      answer:
        "Registration and login endpoints are commonly public; profile and administrative endpoints should require authentication and the appropriate authorization.",
    },
    {
      question: "How should a Spring Boot application store a user's password?",
      answer:
        "Store a one-way password hash produced by a password encoder such as BCrypt, never the plaintext password.",
    },
    {
      question: "What is the difference between a 401 and a 403 response?",
      answer:
        "401 indicates the request is unauthenticated or has invalid credentials; 403 indicates the user is authenticated but lacks permission.",
    },
  ],
  171: [
    {
      question: "What is a microservice?",
      answer:
        "A microservice is an independently deployable service focused on a specific business capability that communicates with other services through APIs or messaging.",
    },
    {
      question: "What is one trade-off of adopting microservices?",
      answer:
        "They can support independent deployment and scaling, but introduce distributed-system complexity such as network failures, monitoring, data consistency, and more involved deployments.",
    },
    {
      question: "What role does service discovery play in a microservices system?",
      answer:
        "It lets services find registered service instances dynamically rather than depending on hardcoded network addresses.",
    },
  ],
  172: [
    {
      question: "What is the main difference between monolithic and microservices architecture?",
      answer:
        "A monolith is built and deployed as one application, while microservices split business capabilities into services that can be deployed independently.",
    },
    {
      question: "Can Spring Boot be used to build microservices?",
      answer:
        "Yes. Spring Boot can build independently deployable services, often alongside Spring Cloud components for concerns such as routing, discovery, and configuration.",
    },
    {
      question: "What is an API Gateway?",
      answer:
        "It is a client-facing entry point that routes requests to backend services and can centralize cross-cutting concerns such as authentication and traffic policies.",
    },
    {
      question: "What is service discovery?",
      answer:
        "It is a mechanism for registering and locating service instances dynamically, avoiding fixed service addresses in clients.",
    },
    {
      question: "Should microservices share one database?",
      answer:
        "Services should generally own their data and expose it through APIs or events rather than sharing tables directly, which reduces coupling between services.",
    },
    {
      question: "What is a major challenge when using microservices?",
      answer:
        "Distributed communication introduces network failures, latency, observability needs, data consistency challenges, and more complex testing and deployment.",
    },
    {
      question: "Can a monolithic application be converted into microservices?",
      answer:
        "Yes. It can be decomposed incrementally around clear business capabilities, with careful management of data ownership and communication boundaries.",
    },
  ],
  173: [
    {
      question: "How does synchronous service communication differ from asynchronous communication?",
      answer:
        "With synchronous communication, the caller waits for a response, commonly over HTTP. With asynchronous messaging, the sender publishes a message and does not wait for the consumer to finish processing it.",
    },
    {
      question: "When might OpenFeign be useful?",
      answer:
        "OpenFeign provides a declarative client for calling HTTP APIs, reducing boilerplate when one Spring service needs to invoke another synchronously.",
    },
    {
      question: "Why should service-to-service HTTP calls use timeouts?",
      answer:
        "Timeouts prevent a slow or unavailable downstream service from holding resources indefinitely and allow the caller to handle failure within a bounded time.",
    },
  ],
  174: [
    {
      question: "When is REST a suitable microservice communication pattern?",
      answer:
        "REST is suitable when the caller needs an immediate request-response result, such as retrieving product details.",
    },
    {
      question: "When is messaging useful between microservices?",
      answer:
        "Messaging is useful for asynchronous, event-driven work such as processing an order or sending notifications without requiring the sender to wait for each consumer.",
    },
    {
      question: "Can a system use both REST and messaging?",
      answer:
        "Yes. Applications often use REST when an immediate response is needed and messaging for decoupled background processing or event distribution.",
    },
  ],
  175: [
    {
      question: "How does an API Gateway route requests in a microservices application?",
      answer:
        "It matches an incoming request against configured routes and forwards it to the corresponding service, optionally applying filters or policies along the way.",
    },
    {
      question: "What concerns can an API Gateway centralize?",
      answer:
        "Depending on the design, it can centralize routing, authentication checks, rate limiting, request filtering, and traffic logging.",
    },
    {
      question: "Should an API Gateway replace authorization checks in each service?",
      answer:
        "No. A gateway can enforce edge policies, but services should still enforce authorization for the resources and actions they own.",
    },
  ],
  176: [
    {
      question: "What problem does service discovery solve?",
      answer:
        "It lets services locate available instances by service identity instead of relying on hardcoded hostnames or addresses that may change.",
    },
    {
      question: "What is the role of a service registry such as Eureka?",
      answer:
        "It tracks service instances that register with it and allows clients or discovery-aware components to look them up.",
    },
    {
      question: "How can service discovery support scaling and availability?",
      answer:
        "It tracks multiple service instances and their changing availability, allowing clients or load balancers to use available instances as services scale or fail.",
    },
  ],
  177: [
    {
      question: "What information does Eureka keep about registered services?",
      answer:
        "It maintains registry information about service names and their available instances so other services can discover them.",
    },
    {
      question: "How does Eureka detect whether a client instance is still available?",
      answer:
        "Clients periodically send heartbeats. If an instance stops renewing its registration, the registry can treat it as unavailable according to its configured behavior.",
    },
    {
      question: "What does Spring Cloud LoadBalancer do with discovered instances?",
      answer:
        "It can choose among available instances of a discovered service when distributing client requests.",
    },
  ],
  178: [
    {
      question: "What problem does Spring Cloud Config Server address?",
      answer:
        "It centralizes external configuration so multiple applications and environments can obtain settings without duplicating them in each service's code.",
    },
    {
      question: "How does a Spring Boot service import configuration from Config Server?",
      answer:
        "Add the Config Client dependency and configure a `spring.config.import` value such as `configserver:http://localhost:8888`, with settings appropriate to the deployment.",
    },
    {
      question: "Where should sensitive configuration values be kept?",
      answer:
        "Protect secrets with an appropriate secret-management mechanism and access controls; do not commit plaintext credentials to a configuration repository.",
    },
  ],
  179: [
    {
      question: "What is distributed configuration management?",
      answer:
        "It is managing configuration for multiple independently running services from a coordinated external source, often with shared and service-specific settings.",
    },
    {
      question: "How does a Spring Cloud Config Client obtain its configuration?",
      answer:
        "The client identifies itself, for example with `spring.application.name`, then imports configuration from Config Server, which returns matching properties from its configured backend.",
    },
    {
      question: "Why should configuration changes be managed carefully across services?",
      answer:
        "A change can affect several services or environments, so it should be access-controlled, validated, and rolled out in a way that avoids inconsistent or incompatible settings.",
    },
  ],
};
