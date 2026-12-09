// Questions de l'évaluation technique Java, en français et en anglais.
// Ce fichier part dans la page du candidat : il ne contient AUCUNE réponse.
// Les réponses et le barème sont dans private/answers.js (référence uniquement).
// type : "qcm" (une réponse), "multi" (plusieurs réponses), "text", "code" (éditeur Java), "stack"
// code : extrait affiché au-dessus de la réponse ; starter : code de départ dans l'éditeur.
const SECTIONS = [
  {id:"A", minutes:12, title:{fr:"Java moderne (8 → 25)", en:"Modern Java (8 → 25)"}},
  {id:"B", minutes:14, title:{fr:"JVM, mémoire et performance", en:"JVM, memory and performance"}},
  {id:"C", minutes:12, title:{fr:"Concurrence et virtual threads", en:"Concurrency and virtual threads"}},
  {id:"D", minutes:8,  title:{fr:"Design patterns et conception", en:"Design patterns and design"}},
  {id:"E", minutes:16, title:{fr:"Spring, Spring Boot et Maven", en:"Spring, Spring Boot and Maven"}},
  {id:"F", minutes:16, title:{fr:"Persistance : JPA, Hibernate, SQL", en:"Persistence: JPA, Hibernate, SQL"}},
  {id:"G", minutes:12, title:{fr:"Lire une stack trace", en:"Reading a stack trace"}},
  {id:"H", minutes:10, title:{fr:"HTTP, Kafka, cloud et CI", en:"HTTP, Kafka, cloud and CI"}},
  {id:"I", minutes:20, title:{fr:"Algorithmique", en:"Algorithms"}}
];

const QUESTIONS = [
// ---------- A. Java moderne ----------
{id:"A1", s:"A", type:"multi", pts:1,
 q:{fr:"Parmi ces versions de Java, lesquelles sont des versions LTS ?",
    en:"Which of these Java versions are LTS releases?"},
 options:{fr:["Java 8","Java 11","Java 17","Java 21","Java 22","Java 25"],
          en:["Java 8","Java 11","Java 17","Java 21","Java 22","Java 25"]}},
{id:"A2", s:"A", type:"text", pts:3,
 q:{fr:"Quelles sont les nouveautés majeures de Java 21 ? Cite-en au moins quatre et explique en une phrase l'intérêt de chacune.",
    en:"What are the major new features of Java 21? Name at least four and explain in one sentence why each one matters."}},
{id:"A3", s:"A", type:"code", pts:3,
 q:{fr:"Réécris ce code en Java 21 avec une interface scellée, des records et le pattern matching dans un switch. Le compilateur doit refuser un switch qui oublie une forme.",
    en:"Rewrite this code in Java 21 using a sealed interface, records and pattern matching in a switch. The compiler must reject a switch that forgets a shape."},
 code:`interface Shape {}
class Circle implements Shape { double radius; }
class Rectangle implements Shape { double width, height; }

static double area(Shape s) {
    if (s instanceof Circle) {
        Circle c = (Circle) s;
        return Math.PI * c.radius * c.radius;
    } else if (s instanceof Rectangle) {
        Rectangle r = (Rectangle) s;
        return r.width * r.height;
    }
    throw new IllegalArgumentException("unknown shape");
}`},
{id:"A4", s:"A", type:"qcm", pts:2,
 q:{fr:"Quelle est la différence entre <code>stream.toList()</code> (Java 16) et <code>stream.collect(Collectors.toList())</code> ?",
    en:"What is the difference between <code>stream.toList()</code> (Java 16) and <code>stream.collect(Collectors.toList())</code>?"},
 options:{fr:[
  "Aucune : toList() est un simple raccourci vers Collectors.toList().",
  "toList() renvoie une liste non modifiable ; Collectors.toList() ne garantit rien sur la mutabilité (en pratique une ArrayList modifiable).",
  "toList() renvoie une ArrayList modifiable ; Collectors.toList() renvoie une liste non modifiable.",
  "toList() refuse les éléments null, contrairement à Collectors.toList()."],
  en:[
  "None: toList() is just a shortcut for Collectors.toList().",
  "toList() returns an unmodifiable list; Collectors.toList() makes no guarantee about mutability (in practice a modifiable ArrayList).",
  "toList() returns a modifiable ArrayList; Collectors.toList() returns an unmodifiable list.",
  "toList() rejects null elements, unlike Collectors.toList()."]}},
{id:"A5", s:"A", type:"text", pts:1,
 q:{fr:"Quels sont les différents types d'exceptions en Java ? Décris la hiérarchie et dis quand tu utilises chacun.",
    en:"What are the different kinds of exceptions in Java? Describe the hierarchy and say when you use each one."}},

// ---------- B. JVM ----------
{id:"B1", s:"B", type:"text", pts:3,
 q:{fr:"Décris les zones mémoire de la JVM. Où vivent un objet créé avec <code>new</code>, une variable locale de type primitif, la définition d'une classe et le code compilé par le JIT ?",
    en:"Describe the JVM memory areas. Where do an object created with <code>new</code>, a local primitive variable, a class definition and JIT-compiled code live?"}},
{id:"B2", s:"B", type:"multi", pts:2,
 q:{fr:"Coche les affirmations vraies sur les garbage collectors.",
    en:"Tick the true statements about garbage collectors."},
 options:{fr:[
  "G1 est le GC par défaut depuis Java 9.",
  "ZGC vise des pauses inférieures à la milliseconde, quelle que soit la taille du heap.",
  "Le Serial GC est le meilleur choix pour un gros serveur à 32 cœurs.",
  "System.gc() garantit qu'une collecte a lieu immédiatement.",
  "ZGC est devenu générationnel en Java 21."],
  en:[
  "G1 has been the default GC since Java 9.",
  "ZGC aims for sub-millisecond pauses, whatever the heap size.",
  "The Serial GC is the best choice for a large 32-core server.",
  "System.gc() guarantees that a collection happens immediately.",
  "ZGC became generational in Java 21."]}},
{id:"B3", s:"B", type:"text", pts:5,
 q:{fr:"En production, une API Spring Boot voit sa latence augmenter régulièrement. Après quelques heures, le CPU est à 100 % puis le service tombe en <code>OutOfMemoryError: Java heap space</code>. Décris ta démarche d'analyse : les données à récupérer, les outils, les hypothèses et la façon de confirmer la cause.",
    en:"In production, a Spring Boot API's latency keeps rising. After a few hours the CPU is at 100 % and the service dies with <code>OutOfMemoryError: Java heap space</code>. Describe how you investigate: the data to collect, the tools, your hypotheses and how you confirm the cause."}},
{id:"B4", s:"B", type:"qcm", pts:2,
 q:{fr:"Qu'affiche ce code ?", en:"What does this code print?"},
 code:`String a = "java";
String b = new String("java");
String c = b.intern();
System.out.println((a == b) + " " + (a == c));`,
 options:{fr:["true true","false false","false true","true false"],
          en:["true true","false false","false true","true false"]}},

// ---------- C. Concurrence ----------
{id:"C1", s:"C", type:"text", pts:4,
 q:{fr:"Qu'est-ce qu'un virtual thread et comment fonctionne-t-il ? Dans quels cas l'utilises-tu, et dans quels cas ne l'utilises-tu pas ? Parle aussi du « pinning ».",
    en:"What is a virtual thread and how does it work? When do you use one, and when do you not? Also explain \"pinning\"."}},
{id:"C2", s:"C", type:"code", pts:3,
 q:{fr:"Ce code compte les mots de plusieurs fichiers en parallèle. Le résultat est faux et varie d'une exécution à l'autre. Explique pourquoi et corrige-le.",
    en:"This code counts words across several files in parallel. The result is wrong and changes from one run to the next. Explain why and fix it."},
 code:`Map<String, Integer> counts = new HashMap<>();
try (ExecutorService pool = Executors.newFixedThreadPool(8)) {
    for (Path file : files) {
        pool.submit(() -> {
            for (String word : Files.readAllLines(file)) {
                Integer n = counts.get(word);
                counts.put(word, n == null ? 1 : n + 1);
            }
            return null;
        });
    }
}`},
{id:"C3", s:"C", type:"qcm", pts:1,
 q:{fr:"Quelle est la différence entre <code>thenApply</code> et <code>thenCompose</code> sur un <code>CompletableFuture</code> ?",
    en:"What is the difference between <code>thenApply</code> and <code>thenCompose</code> on a <code>CompletableFuture</code>?"},
 options:{fr:[
  "thenApply est asynchrone, thenCompose est synchrone.",
  "thenApply transforme le résultat avec une fonction T → U ; thenCompose enchaîne une fonction T → CompletableFuture<U> et « aplatit » le résultat.",
  "thenCompose combine deux futures indépendants, comme thenCombine.",
  "Aucune différence, ce sont des alias."],
  en:[
  "thenApply is asynchronous, thenCompose is synchronous.",
  "thenApply transforms the result with a T → U function; thenCompose chains a T → CompletableFuture<U> function and \"flattens\" the result.",
  "thenCompose combines two independent futures, like thenCombine.",
  "No difference, they are aliases."]}},
{id:"C4", s:"C", type:"qcm", pts:2,
 q:{fr:"Que garantit le mot-clé <code>volatile</code> sur un champ ?",
    en:"What does the <code>volatile</code> keyword guarantee on a field?"},
 options:{fr:[
  "L'atomicité de toutes les opérations, y compris i++.",
  "La visibilité des écritures entre threads et l'interdiction de certains réordonnancements, mais pas l'atomicité des opérations composées.",
  "L'exclusion mutuelle, comme synchronized.",
  "Que le champ est stocké hors du heap."],
  en:[
  "Atomicity of every operation, including i++.",
  "Visibility of writes across threads and no reordering of certain operations, but not atomicity of compound operations.",
  "Mutual exclusion, like synchronized.",
  "That the field is stored off-heap."]}},

// ---------- D. Design patterns ----------
{id:"D1", s:"D", type:"qcm", pts:1,
 q:{fr:"Sur quel design pattern repose principalement le fonctionnement de <code>@Transactional</code> dans Spring ?",
    en:"Which design pattern does Spring's <code>@Transactional</code> mainly rely on?"},
 options:{fr:["Singleton","Proxy","Observer","Builder"], en:["Singleton","Proxy","Observer","Builder"]}},
{id:"D2", s:"D", type:"text", pts:3,
 q:{fr:"Quelle est la différence entre les patterns Strategy et State ? Donne un exemple concret de chacun. Explique ensuite les principes Open/Closed et Dependency Inversion (le O et le D de SOLID) avec un exemple tiré de ton expérience.",
    en:"What is the difference between the Strategy and State patterns? Give a concrete example of each. Then explain the Open/Closed and Dependency Inversion principles (the O and the D in SOLID) with an example from your experience."}},
{id:"D3", s:"D", type:"code", pts:4,
 q:{fr:"Refactorise ce service pour pouvoir ajouter un moyen de paiement sans modifier la classe. Utilise Spring pour l'injection.",
    en:"Refactor this service so a new payment method can be added without changing the class. Use Spring for injection."},
 code:`@Service
public class PaymentService {
    public Receipt pay(Order order, String method) {
        if ("CARD".equals(method)) {
            // 40 lines: call the card provider
        } else if ("PAYPAL".equals(method)) {
            // 35 lines: call PayPal
        } else if ("TRANSFER".equals(method)) {
            // 30 lines: bank transfer
        }
        throw new IllegalArgumentException("Unknown method: " + method);
    }
}`},

// ---------- E. Spring ----------
{id:"E1", s:"E", type:"text", pts:4,
 q:{fr:"Qu'est-ce qu'une transaction côté Spring ? Explique comment <code>@Transactional</code> fonctionne, les principales propagations, et ce qui se passe quand la transaction échoue. Dans quels cas y a-t-il rollback ou pas ?",
    en:"What is a transaction in Spring? Explain how <code>@Transactional</code> works, the main propagation types, and what happens when the transaction fails. When is there a rollback, and when not?"}},
{id:"E2", s:"E", type:"code", pts:4,
 q:{fr:"La méthode <code>importAll()</code> appelle <code>importOne()</code> pour chaque ligne. On s'attend à ce que chaque ligne soit commitée dans sa propre transaction, mais ce n'est pas le cas. Que se passe-t-il, pourquoi, et comment le corriger ?",
    en:"<code>importAll()</code> calls <code>importOne()</code> for each line. Each line is expected to be committed in its own transaction, but it is not. What happens, why, and how do you fix it?"},
 code:`@Service
public class ImportService {

    public void importAll(List<Line> lines) {
        for (Line line : lines) {
            try {
                importOne(line);
            } catch (Exception e) {
                log.warn("Line rejected", e);
            }
        }
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void importOne(Line line) {
        repository.save(toEntity(line));
        auditRepository.save(new Audit(line));
    }
}`},
{id:"E3", s:"E", type:"qcm", pts:2,
 q:{fr:"Une méthode <code>@Transactional</code> (REQUIRED) appelle, via un autre bean, une méthode <code>@Transactional(propagation = REQUIRED)</code> qui lève une RuntimeException. L'appelant attrape l'exception et continue normalement. Que se passe-t-il à la fin de la méthode appelante ?",
    en:"A <code>@Transactional</code> (REQUIRED) method calls, through another bean, a <code>@Transactional(propagation = REQUIRED)</code> method that throws a RuntimeException. The caller catches the exception and carries on. What happens when the calling method ends?"},
 options:{fr:[
  "La transaction est commitée normalement, puisque l'exception a été attrapée.",
  "Seules les opérations de la méthode interne sont annulées.",
  "La transaction a été marquée rollback-only : le commit échoue avec une UnexpectedRollbackException.",
  "Spring crée automatiquement une nouvelle transaction pour la suite."],
  en:[
  "The transaction commits normally, since the exception was caught.",
  "Only the inner method's operations are rolled back.",
  "The transaction was marked rollback-only: the commit fails with an UnexpectedRollbackException.",
  "Spring automatically starts a new transaction for the rest."]}},
{id:"E4", s:"E", type:"text", pts:2,
 q:{fr:"Quels sont les avantages de Spring Boot par rapport à Spring « classique » ? Explique comment fonctionne l'auto-configuration et comment tu en désactives ou remplaces une partie.",
    en:"What are the advantages of Spring Boot over \"classic\" Spring? Explain how auto-configuration works and how you disable or replace part of it."}},
{id:"E5", s:"E", type:"qcm", pts:2,
 q:{fr:"Deux dépendances de ton projet Maven tirent deux versions différentes de jackson-databind (transitivement). Laquelle Maven retient-il par défaut ?",
    en:"Two dependencies of your Maven project pull in two different versions of jackson-databind (transitively). Which one does Maven pick by default?"},
 options:{fr:[
  "Toujours la version la plus récente.",
  "La plus proche dans l'arbre des dépendances (« nearest wins ») ; à profondeur égale, la première déclarée.",
  "Les deux, chargées par des classloaders différents.",
  "Aucune : le build échoue tant que le conflit n'est pas résolu."],
  en:[
  "Always the most recent version.",
  "The nearest one in the dependency tree (\"nearest wins\"); at equal depth, the first one declared.",
  "Both, loaded by different classloaders.",
  "Neither: the build fails until the conflict is resolved."]}},

// ---------- F. Persistance ----------
{id:"F1", s:"F", type:"text", pts:4,
 q:{fr:"Explique les différents niveaux de cache d'Hibernate : leur portée, leur activation, ce qu'ils stockent et leurs risques (notamment dans une application déployée sur plusieurs instances).",
    en:"Explain Hibernate's cache levels: their scope, how they are enabled, what they store and their risks (especially in an application deployed on several instances)."}},
{id:"F2", s:"F", type:"code", pts:3,
 q:{fr:"Ce code est lent en production : il génère des centaines de requêtes SQL. Nomme le problème, explique-le et propose au moins deux corrections.",
    en:"This code is slow in production: it fires hundreds of SQL queries. Name the problem, explain it and suggest at least two fixes."},
 code:`@Entity
class Order {
    @Id Long id;
    @OneToMany(mappedBy = "order", fetch = FetchType.LAZY)
    List<OrderLine> lines;
}

@Transactional(readOnly = true)
public BigDecimal totalOfTheDay(LocalDate day) {
    List<Order> orders = orderRepository.findByDay(day);   // 500 orders
    BigDecimal total = BigDecimal.ZERO;
    for (Order o : orders) {
        for (OrderLine l : o.lines) {
            total = total.add(l.price());
        }
    }
    return total;
}`},
{id:"F3", s:"F", type:"qcm", pts:2,
 q:{fr:"Selon le standard SQL, quel est le niveau d'isolation le plus faible qui empêche les lectures non répétables, sans forcément empêcher les lectures fantômes ?",
    en:"According to the SQL standard, what is the weakest isolation level that prevents non-repeatable reads, without necessarily preventing phantom reads?"},
 options:{fr:["READ UNCOMMITTED","READ COMMITTED","REPEATABLE READ","SERIALIZABLE"],
          en:["READ UNCOMMITTED","READ COMMITTED","REPEATABLE READ","SERIALIZABLE"]}},
{id:"F4", s:"F", type:"text", pts:3,
 q:{fr:"Qu'est-ce qu'un index en base de données ? Quels sont ses avantages et ses inconvénients ? Avec un index composite sur <code>(last_name, first_name)</code>, quelles requêtes en profitent ? Donne des cas où un index existant n'est pas utilisé.",
    en:"What is a database index? What are its advantages and drawbacks? With a composite index on <code>(last_name, first_name)</code>, which queries benefit from it? Give cases where an existing index is not used."}},
{id:"F5", s:"F", type:"qcm", pts:2,
 q:{fr:"Ton projet utilise Flyway. Un développeur modifie le script <code>V2__add_customer.sql</code>, déjà appliqué en recette, puis redémarre l'application en recette. Que se passe-t-il ?",
    en:"Your project uses Flyway. A developer edits <code>V2__add_customer.sql</code>, already applied in the test environment, then restarts the application there. What happens?"},
 options:{fr:[
  "Flyway rejoue V2 avec le nouveau contenu.",
  "Flyway ignore la modification, puisque V2 est déjà appliqué.",
  "La validation échoue (checksum différent) et l'application ne démarre pas.",
  "Flyway crée automatiquement un script V2.1."],
  en:[
  "Flyway re-runs V2 with the new content.",
  "Flyway ignores the change, since V2 is already applied.",
  "Validation fails (checksum mismatch) and the application does not start.",
  "Flyway automatically creates a V2.1 script."]}},

// ---------- G. Stack traces ----------
{id:"G1", s:"G", type:"stack", pts:3,
 q:{fr:"L'application ne démarre plus après un merge. Lis cette trace : quelle est la cause racine, quelle ligne la donne, et comment corriges-tu ?",
    en:"The application no longer starts after a merge. Read this trace: what is the root cause, which line tells you, and how do you fix it?"},
 code:`org.springframework.beans.factory.UnsatisfiedDependencyException: Error creating bean with name 'invoiceController' defined in file [.../InvoiceController.class]: Unsatisfied dependency expressed through constructor parameter 0: Error creating bean with name 'invoiceService' defined in file [.../InvoiceService.class]: Unsatisfied dependency expressed through constructor parameter 1: No qualifying bean of type 'fr.sijo.billing.PdfRenderer' available: expected single matching bean but found 2: itextPdfRenderer,openPdfRenderer
	at org.springframework.beans.factory.support.ConstructorResolver.createArgumentArray(ConstructorResolver.java:795)
	at org.springframework.beans.factory.support.ConstructorResolver.autowireConstructor(ConstructorResolver.java:237)
	...
	at fr.sijo.billing.BillingApplication.main(BillingApplication.java:12)
Caused by: org.springframework.beans.factory.UnsatisfiedDependencyException: Error creating bean with name 'invoiceService' ...
	... 19 common frames omitted
Caused by: org.springframework.beans.factory.NoUniqueBeanDefinitionException: No qualifying bean of type 'fr.sijo.billing.PdfRenderer' available: expected single matching bean but found 2: itextPdfRenderer,openPdfRenderer
	at org.springframework.beans.factory.support.DefaultListableBeanFactory.doResolveDependency(DefaultListableBeanFactory.java:1418)
	... 33 common frames omitted`},
{id:"G2", s:"G", type:"stack", pts:3,
 q:{fr:"Un batch plante avec cette trace. Quelle ligne de quel fichier dois-tu ouvrir en premier, quelle valeur est nulle, et que signifie « ... 12 more » ?",
    en:"A batch job crashes with this trace. Which line of which file do you open first, which value is null, and what does \"... 12 more\" mean?"},
 code:`java.lang.IllegalStateException: Discount computation failed for batch 2026-12-08
	at fr.sijo.pricing.batch.DiscountJob.run(DiscountJob.java:58)
	at fr.sijo.pricing.batch.BatchLauncher.lambda$launch$0(BatchLauncher.java:31)
	at java.base/java.util.concurrent.ThreadPoolExecutor.runWorker(ThreadPoolExecutor.java:1144)
	at java.base/java.lang.Thread.run(Thread.java:1583)
Caused by: java.lang.NullPointerException: Cannot invoke "java.math.BigDecimal.multiply(java.math.BigDecimal)" because the return value of "fr.sijo.pricing.model.Customer.getLoyaltyRate()" is null
	at fr.sijo.pricing.service.DiscountService.lambda$computeAll$2(DiscountService.java:87)
	at java.base/java.util.stream.ReferencePipeline$3$1.accept(ReferencePipeline.java:197)
	at java.base/java.util.ArrayList$ArrayListSpliterator.forEachRemaining(ArrayList.java:1708)
	at java.base/java.util.stream.AbstractPipeline.copyInto(AbstractPipeline.java:509)
	at java.base/java.util.stream.ReferencePipeline.collect(ReferencePipeline.java:682)
	at fr.sijo.pricing.service.DiscountService.computeAll(DiscountService.java:89)
	at fr.sijo.pricing.batch.DiscountJob.run(DiscountJob.java:52)
	... 12 more`},
{id:"G3", s:"G", type:"stack", pts:2,
 q:{fr:"Cette erreur apparaît sur <code>GET /api/orders/42</code>. Explique la cause et propose deux corrections propres (la propriété <code>spring.jpa.open-in-view</code> est à <code>false</code>).",
    en:"This error shows up on <code>GET /api/orders/42</code>. Explain the cause and suggest two clean fixes (<code>spring.jpa.open-in-view</code> is set to <code>false</code>)."},
 code:`org.springframework.http.converter.HttpMessageNotWritableException: Could not write JSON: failed to lazily initialize a collection of role: fr.sijo.shop.Order.lines: could not initialize proxy - no Session
	at org.springframework.http.converter.json.AbstractJackson2HttpMessageConverter.writeInternal(AbstractJackson2HttpMessageConverter.java:492)
	...
Caused by: org.hibernate.LazyInitializationException: failed to lazily initialize a collection of role: fr.sijo.shop.Order.lines: could not initialize proxy - no Session
	at org.hibernate.collection.spi.AbstractPersistentCollection.throwLazyInitializationException(AbstractPersistentCollection.java:635)
	at org.hibernate.collection.spi.PersistentBag.iterator(PersistentBag.java:371)
	at com.fasterxml.jackson.databind.ser.std.CollectionSerializer.serializeContents(CollectionSerializer.java:132)
	... 48 more`},
{id:"G4", s:"G", type:"stack", pts:2,
 q:{fr:"L'application ne répond plus. Voici un extrait du thread dump (<code>jstack</code>). Que se passe-t-il, et comment l'éviter dans le code ?",
    en:"The application stopped responding. Here is an excerpt of the thread dump (<code>jstack</code>). What is happening, and how do you prevent it in the code?"},
 code:`"transfer-1" #31 prio=5 os_prio=0 tid=0x00007f2a3c0b8000 nid=0x5e03 waiting for monitor entry
   java.lang.Thread.State: BLOCKED (on object monitor)
	at fr.sijo.bank.TransferService.transfer(TransferService.java:24)
	- waiting to lock <0x000000076b2a1c18> (a fr.sijo.bank.Account)
	- locked <0x000000076b2a1b90> (a fr.sijo.bank.Account)

"transfer-2" #32 prio=5 os_prio=0 tid=0x00007f2a3c0ba000 nid=0x5e04 waiting for monitor entry
   java.lang.Thread.State: BLOCKED (on object monitor)
	at fr.sijo.bank.TransferService.transfer(TransferService.java:24)
	- waiting to lock <0x000000076b2a1b90> (a fr.sijo.bank.Account)
	- locked <0x000000076b2a1c18> (a fr.sijo.bank.Account)

Found one Java-level deadlock:
=============================`},

// ---------- H. Écosystème ----------
{id:"H1", s:"H", type:"multi", pts:2,
 q:{fr:"Coche les affirmations vraies sur HTTP.", en:"Tick the true statements about HTTP."},
 options:{fr:[
  "GET, PUT et DELETE sont idempotents.",
  "POST est idempotent.",
  "PUT remplace la ressource entière ; PATCH en modifie une partie.",
  "PATCH est toujours idempotent.",
  "Un 409 Conflict est adapté à une mise à jour refusée pour conflit de version (verrou optimiste)."],
  en:[
  "GET, PUT and DELETE are idempotent.",
  "POST is idempotent.",
  "PUT replaces the whole resource; PATCH modifies part of it.",
  "PATCH is always idempotent.",
  "A 409 Conflict fits an update rejected because of a version conflict (optimistic locking)."]}},
{id:"H2", s:"H", type:"text", pts:3,
 q:{fr:"Qu'est-ce que Kafka ? Explique son architecture. Que se passe-t-il quand le traitement d'un message échoue côté consommateur, et comment le gères-tu ? Quelles autres technologies font la même chose ?",
    en:"What is Kafka? Explain its architecture. What happens when processing a message fails on the consumer side, and how do you handle it? Which other technologies do the same job?"}},
{id:"H3", s:"H", type:"text", pts:2,
 q:{fr:"En quelques lignes : c'est quoi le cloud, Docker et Kubernetes ? Puis décris le workflow de CI/CD de ton projet actuel ou dernier projet, du commit à la production.",
    en:"In a few lines: what are the cloud, Docker and Kubernetes? Then describe the CI/CD workflow of your current or last project, from commit to production."}},
{id:"H4", s:"H", type:"qcm", pts:1,
 q:{fr:"Dans Kubernetes, que se passe-t-il quand la <em>readiness probe</em> d'un pod échoue ?",
    en:"In Kubernetes, what happens when a pod's <em>readiness probe</em> fails?"},
 options:{fr:[
  "Le conteneur est redémarré.",
  "Le pod est retiré des endpoints du Service : il ne reçoit plus de trafic, mais il n'est pas redémarré.",
  "Le pod est supprimé et recréé sur un autre nœud.",
  "Rien, la readiness probe n'est utilisée qu'au démarrage."],
  en:[
  "The container is restarted.",
  "The pod is removed from the Service's endpoints: it gets no more traffic, but it is not restarted.",
  "The pod is deleted and recreated on another node.",
  "Nothing, the readiness probe is only used at startup."]}},

// ---------- I. Algorithmique ----------
{id:"I1", s:"I", type:"code", pts:5,
 q:{fr:"Fusion d'intervalles. Écris une méthode qui fusionne les intervalles qui se chevauchent et donne sa complexité. Exemple : <code>[[1,3],[2,6],[8,10],[15,18]]</code> donne <code>[[1,6],[8,10],[15,18]]</code>, et <code>[[1,4],[4,5]]</code> donne <code>[[1,5]]</code>.",
    en:"Merge intervals. Write a method that merges overlapping intervals and give its complexity. Example: <code>[[1,3],[2,6],[8,10],[15,18]]</code> gives <code>[[1,6],[8,10],[15,18]]</code>, and <code>[[1,4],[4,5]]</code> gives <code>[[1,5]]</code>."},
 starter:`public static int[][] merge(int[][] intervals) {
    // TODO
}`},
{id:"I2", s:"I", type:"code", pts:4,
 q:{fr:"Écris une méthode qui vérifie qu'une chaîne de parenthèses <code>()[]{}</code> est bien formée. Exemples : <code>\"([]{})\"</code> → true, <code>\"([)]\"</code> → false, <code>\"((\"</code> → false. Quelle structure utilises-tu, et pourquoi pas <code>java.util.Stack</code> ?",
    en:"Write a method that checks whether a string of brackets <code>()[]{}</code> is well-formed. Examples: <code>\"([]{})\"</code> → true, <code>\"([)]\"</code> → false, <code>\"((\"</code> → false. Which data structure do you use, and why not <code>java.util.Stack</code>?"},
 starter:`public static boolean isValid(String s) {
    // TODO
}`},
{id:"I3", s:"I", type:"code", pts:5,
 q:{fr:"Implémente un cache LRU de capacité fixe avec <code>get</code> et <code>put</code> en O(1). Quand le cache est plein, <code>put</code> retire l'élément utilisé le moins récemment. Dis comment tu le rendrais utilisable par plusieurs threads.",
    en:"Implement a fixed-capacity LRU cache with O(1) <code>get</code> and <code>put</code>. When the cache is full, <code>put</code> evicts the least recently used entry. Say how you would make it safe for several threads."},
 starter:`public class LruCache<K, V> {
    public LruCache(int capacity) { }
    public V get(K key) { }
    public void put(K key, V value) { }
}`}
];
