// Questions de l'évaluation technique Java senior / tech lead.
// Ce fichier part dans la page du candidat : il ne contient AUCUNE réponse.
// Les réponses et le barème détaillé sont dans answers.js (référence uniquement).
// type : "qcm" (une réponse), "multi" (plusieurs réponses), "text", "code", "stack"
const SECTIONS = [
  {id:"A", title:"Java moderne (8 → 25)", minutes:12},
  {id:"B", title:"JVM, mémoire et performance", minutes:14},
  {id:"C", title:"Concurrence et virtual threads", minutes:12},
  {id:"D", title:"Design patterns et conception", minutes:8},
  {id:"E", title:"Spring, Spring Boot et Maven", minutes:16},
  {id:"F", title:"Persistance : JPA, Hibernate, SQL", minutes:16},
  {id:"G", title:"Lire une stack trace", minutes:12},
  {id:"H", title:"HTTP, Kafka, cloud et CI", minutes:10},
  {id:"I", title:"Algorithmique", minutes:20}
];

const QUESTIONS = [
// ---------- A. Java moderne ----------
{id:"A1", s:"A", type:"multi", pts:1,
 q:"Parmi ces versions de Java, lesquelles sont des versions LTS ?",
 options:["Java 8","Java 11","Java 17","Java 21","Java 22","Java 25"]},
{id:"A2", s:"A", type:"text", pts:3,
 q:"Quelles sont les nouveautés majeures de Java 21 ? Cite-en au moins quatre et explique en une phrase l'intérêt de chacune."},
{id:"A3", s:"A", type:"code", pts:3,
 q:"Réécris ce code en Java 21 avec une interface scellée, des records et le pattern matching dans un switch. Le compilateur doit refuser un switch qui oublie une forme.",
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
    throw new IllegalArgumentException("forme inconnue");
}`},
{id:"A4", s:"A", type:"qcm", pts:2,
 q:"Quelle est la différence entre <code>stream.toList()</code> (Java 16) et <code>stream.collect(Collectors.toList())</code> ?",
 options:[
  "Aucune : toList() est un simple raccourci vers Collectors.toList().",
  "toList() renvoie une liste non modifiable ; Collectors.toList() ne garantit rien sur la mutabilité (en pratique une ArrayList modifiable).",
  "toList() renvoie une ArrayList modifiable ; Collectors.toList() renvoie une liste non modifiable.",
  "toList() refuse les éléments null, contrairement à Collectors.toList()."
 ]},
{id:"A5", s:"A", type:"text", pts:1,
 q:"Quels sont les différents types d'exceptions en Java ? Décris la hiérarchie et dis quand tu utilises chacun."},

// ---------- B. JVM ----------
{id:"B1", s:"B", type:"text", pts:3,
 q:"Décris les zones mémoire de la JVM. Où vivent un objet créé avec <code>new</code>, une variable locale de type primitif, la définition d'une classe et le code compilé par le JIT ?"},
{id:"B2", s:"B", type:"multi", pts:2,
 q:"Coche les affirmations vraies sur les garbage collectors.",
 options:[
  "G1 est le GC par défaut depuis Java 9.",
  "ZGC vise des pauses inférieures à la milliseconde, quelle que soit la taille du heap.",
  "Le Serial GC est le meilleur choix pour un gros serveur à 32 cœurs.",
  "System.gc() garantit qu'une collecte a lieu immédiatement.",
  "ZGC est devenu générationnel en Java 21."
 ]},
{id:"B3", s:"B", type:"text", pts:5,
 q:"En production, une API Spring Boot voit sa latence augmenter régulièrement. Après quelques heures, le CPU est à 100 % puis le service tombe en <code>OutOfMemoryError: Java heap space</code>. Décris ta démarche d'analyse : les données à récupérer, les outils, les hypothèses et la façon de confirmer la cause."},
{id:"B4", s:"B", type:"qcm", pts:2,
 q:"Qu'affiche ce code ?",
 code:`String a = "java";
String b = new String("java");
String c = b.intern();
System.out.println((a == b) + " " + (a == c));`,
 options:["true true","false false","false true","true false"]},

// ---------- C. Concurrence ----------
{id:"C1", s:"C", type:"text", pts:4,
 q:"Qu'est-ce qu'un virtual thread et comment fonctionne-t-il ? Dans quels cas l'utilises-tu, et dans quels cas ne l'utilises-tu pas ? Parle aussi du « pinning »."},
{id:"C2", s:"C", type:"code", pts:3,
 q:"Ce code compte les mots de plusieurs fichiers en parallèle. Le résultat est faux et varie d'une exécution à l'autre. Explique pourquoi et corrige-le.",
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
 q:"Quelle est la différence entre <code>thenApply</code> et <code>thenCompose</code> sur un <code>CompletableFuture</code> ?",
 options:[
  "thenApply est asynchrone, thenCompose est synchrone.",
  "thenApply transforme le résultat avec une fonction T → U ; thenCompose enchaîne une fonction T → CompletableFuture<U> et « aplatit » le résultat.",
  "thenCompose combine deux futures indépendants, comme thenCombine.",
  "Aucune différence, ce sont des alias."
 ]},
{id:"C4", s:"C", type:"qcm", pts:2,
 q:"Que garantit le mot-clé <code>volatile</code> sur un champ ?",
 options:[
  "L'atomicité de toutes les opérations, y compris i++.",
  "La visibilité des écritures entre threads et l'interdiction de certains réordonnancements, mais pas l'atomicité des opérations composées.",
  "L'exclusion mutuelle, comme synchronized.",
  "Que le champ est stocké hors du heap."
 ]},

// ---------- D. Design patterns ----------
{id:"D1", s:"D", type:"qcm", pts:1,
 q:"Sur quel design pattern repose principalement le fonctionnement de <code>@Transactional</code> dans Spring ?",
 options:["Singleton","Proxy","Observer","Builder"]},
{id:"D2", s:"D", type:"text", pts:3,
 q:"Quelle est la différence entre les patterns Strategy et State ? Donne un exemple concret de chacun. Explique ensuite les principes Open/Closed et Dependency Inversion (le O et le D de SOLID) avec un exemple tiré de ton expérience."},
{id:"D3", s:"D", type:"code", pts:4,
 q:"Refactorise ce service pour pouvoir ajouter un moyen de paiement sans modifier la classe. Utilise Spring pour l'injection.",
 code:`@Service
public class PaymentService {
    public Receipt pay(Order order, String method) {
        if ("CARD".equals(method)) {
            // 40 lignes : appel au prestataire carte
        } else if ("PAYPAL".equals(method)) {
            // 35 lignes : appel PayPal
        } else if ("TRANSFER".equals(method)) {
            // 30 lignes : virement
        }
        throw new IllegalArgumentException("Moyen inconnu : " + method);
    }
}`},

// ---------- E. Spring ----------
{id:"E1", s:"E", type:"text", pts:4,
 q:"Qu'est-ce qu'une transaction côté Spring ? Explique comment <code>@Transactional</code> fonctionne, les principales propagations, et ce qui se passe quand la transaction échoue. Dans quels cas y a-t-il rollback ou pas ?"},
{id:"E2", s:"E", type:"code", pts:4,
 q:"La méthode <code>importAll()</code> appelle <code>importOne()</code> pour chaque ligne. On s'attend à ce que chaque ligne soit commitée dans sa propre transaction, mais une erreur sur une ligne annule tout ou rien n'est transactionnel. Que se passe-t-il, pourquoi, et comment le corriger ?",
 code:`@Service
public class ImportService {

    public void importAll(List<Line> lines) {
        for (Line line : lines) {
            try {
                importOne(line);
            } catch (Exception e) {
                log.warn("Ligne rejetée", e);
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
 q:"Une méthode <code>@Transactional</code> (REQUIRED) appelle, via un autre bean, une méthode <code>@Transactional(propagation = REQUIRED)</code> qui lève une RuntimeException. L'appelant attrape l'exception et continue normalement. Que se passe-t-il à la fin de la méthode appelante ?",
 options:[
  "La transaction est commitée normalement, puisque l'exception a été attrapée.",
  "Seules les opérations de la méthode interne sont annulées.",
  "La transaction a été marquée rollback-only : le commit échoue avec une UnexpectedRollbackException.",
  "Spring crée automatiquement une nouvelle transaction pour la suite."
 ]},
{id:"E4", s:"E", type:"text", pts:2,
 q:"Quels sont les avantages de Spring Boot par rapport à Spring « classique » ? Explique comment fonctionne l'auto-configuration et comment tu en désactives ou remplaces une partie."},
{id:"E5", s:"E", type:"qcm", pts:2,
 q:"Deux dépendances de ton projet Maven tirent deux versions différentes de jackson-databind (transitivement). Laquelle Maven retient-il par défaut ?",
 options:[
  "Toujours la version la plus récente.",
  "La plus proche dans l'arbre des dépendances (« nearest wins ») ; à profondeur égale, la première déclarée.",
  "Les deux, chargées par des classloaders différents.",
  "Aucune : le build échoue tant que le conflit n'est pas résolu."
 ]},

// ---------- F. Persistance ----------
{id:"F1", s:"F", type:"text", pts:4,
 q:"Explique les différents niveaux de cache d'Hibernate : leur portée, leur activation, ce qu'ils stockent et leurs risques (notamment dans une application déployée sur plusieurs instances)."},
{id:"F2", s:"F", type:"code", pts:3,
 q:"Ce code est lent en production : il génère des centaines de requêtes SQL. Nomme le problème, explique-le et propose au moins deux corrections.",
 code:`@Entity
class Order {
    @Id Long id;
    @OneToMany(mappedBy = "order", fetch = FetchType.LAZY)
    List<OrderLine> lines;
}

@Transactional(readOnly = true)
public BigDecimal totalOfTheDay(LocalDate day) {
    List<Order> orders = orderRepository.findByDay(day);   // 500 commandes
    BigDecimal total = BigDecimal.ZERO;
    for (Order o : orders) {
        for (OrderLine l : o.lines) {
            total = total.add(l.price());
        }
    }
    return total;
}`},
{id:"F3", s:"F", type:"qcm", pts:2,
 q:"Selon le standard SQL, quel est le niveau d'isolation le plus faible qui empêche les lectures non répétables, sans forcément empêcher les lectures fantômes ?",
 options:["READ UNCOMMITTED","READ COMMITTED","REPEATABLE READ","SERIALIZABLE"]},
{id:"F4", s:"F", type:"text", pts:3,
 q:"Qu'est-ce qu'un index en base de données ? Quels sont ses avantages et ses inconvénients ? Avec un index composite sur <code>(last_name, first_name)</code>, quelles requêtes en profitent ? Donne des cas où un index existant n'est pas utilisé."},
{id:"F5", s:"F", type:"qcm", pts:2,
 q:"Ton projet utilise Flyway. Un développeur modifie le script <code>V2__add_customer.sql</code>, déjà appliqué en recette, puis redémarre l'application en recette. Que se passe-t-il ?",
 options:[
  "Flyway rejoue V2 avec le nouveau contenu.",
  "Flyway ignore la modification, puisque V2 est déjà appliqué.",
  "La validation échoue (checksum différent) et l'application ne démarre pas.",
  "Flyway crée automatiquement un script V2.1."
 ]},

// ---------- G. Stack traces ----------
{id:"G1", s:"G", type:"stack", pts:3,
 q:"L'application ne démarre plus après un merge. Lis cette trace : quelle est la cause racine, quelle ligne la donne, et comment corriges-tu ?",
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
 q:"Un batch plante avec cette trace. Quelle ligne de quel fichier dois-tu ouvrir en premier, quelle valeur est nulle, et que signifie « ... 12 more » ?",
 code:`java.lang.IllegalStateException: Échec du calcul des remises du lot 2026-12-08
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
 q:"Cette erreur apparaît sur <code>GET /api/orders/42</code>. Explique la cause et propose deux corrections propres (la propriété <code>spring.jpa.open-in-view</code> est à <code>false</code>).",
 code:`org.springframework.http.converter.HttpMessageNotWritableException: Could not write JSON: failed to lazily initialize a collection of role: fr.sijo.shop.Order.lines: could not initialize proxy - no Session
	at org.springframework.http.converter.json.AbstractJackson2HttpMessageConverter.writeInternal(AbstractJackson2HttpMessageConverter.java:492)
	...
Caused by: org.hibernate.LazyInitializationException: failed to lazily initialize a collection of role: fr.sijo.shop.Order.lines: could not initialize proxy - no Session
	at org.hibernate.collection.spi.AbstractPersistentCollection.throwLazyInitializationException(AbstractPersistentCollection.java:635)
	at org.hibernate.collection.spi.PersistentBag.iterator(PersistentBag.java:371)
	at com.fasterxml.jackson.databind.ser.std.CollectionSerializer.serializeContents(CollectionSerializer.java:132)
	... 48 more`},
{id:"G4", s:"G", type:"stack", pts:2,
 q:"L'application ne répond plus. Voici un extrait du thread dump (<code>jstack</code>). Que se passe-t-il, et comment l'éviter dans le code ?",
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
 q:"Coche les affirmations vraies sur HTTP.",
 options:[
  "GET, PUT et DELETE sont idempotents.",
  "POST est idempotent.",
  "PUT remplace la ressource entière ; PATCH en modifie une partie.",
  "PATCH est toujours idempotent.",
  "Un 409 Conflict est adapté à une mise à jour refusée pour conflit de version (verrou optimiste)."
 ]},
{id:"H2", s:"H", type:"text", pts:3,
 q:"Qu'est-ce que Kafka ? Explique son architecture. Que se passe-t-il quand le traitement d'un message échoue côté consommateur, et comment le gères-tu ? Quelles autres technologies font la même chose ?"},
{id:"H3", s:"H", type:"text", pts:2,
 q:"En quelques lignes : c'est quoi le cloud, Docker et Kubernetes ? Puis décris le workflow de CI/CD de ton projet actuel ou dernier projet, du commit à la production."},
{id:"H4", s:"H", type:"qcm", pts:1,
 q:"Dans Kubernetes, que se passe-t-il quand la <em>readiness probe</em> d'un pod échoue ?",
 options:[
  "Le conteneur est redémarré.",
  "Le pod est retiré des endpoints du Service : il ne reçoit plus de trafic, mais il n'est pas redémarré.",
  "Le pod est supprimé et recréé sur un autre nœud.",
  "Rien, la readiness probe n'est utilisée qu'au démarrage."
 ]},

// ---------- I. Algorithmique ----------
{id:"I1", s:"I", type:"code", pts:5,
 q:"Fusion d'intervalles. Écris une méthode qui fusionne les intervalles qui se chevauchent et donne sa complexité. Exemple : <code>[[1,3],[2,6],[8,10],[15,18]]</code> donne <code>[[1,6],[8,10],[15,18]]</code>, et <code>[[1,4],[4,5]]</code> donne <code>[[1,5]]</code>.",
 code:`public static int[][] merge(int[][] intervals) {
    // à compléter
}`},
{id:"I2", s:"I", type:"code", pts:4,
 q:"Écris une méthode qui vérifie qu'une chaîne de parenthèses <code>()[]{}</code> est bien formée. Exemples : <code>\"([]{})\"</code> → true, <code>\"([)]\"</code> → false, <code>\"((\"</code> → false. Quelle structure utilises-tu, et pourquoi pas <code>java.util.Stack</code> ?",
 code:`public static boolean isValid(String s) {
    // à compléter
}`},
{id:"I3", s:"I", type:"code", pts:5,
 q:"Implémente un cache LRU de capacité fixe avec <code>get</code> et <code>put</code> en O(1). Quand le cache est plein, <code>put</code> retire l'élément utilisé le moins récemment. Dis comment tu le rendrais utilisable par plusieurs threads.",
 code:`public class LruCache<K, V> {
    public LruCache(int capacity) { }
    public V get(K key) { }
    public void put(K key, V value) { }
}`}
];
