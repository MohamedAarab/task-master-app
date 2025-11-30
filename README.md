# TaskMasterApp

## Overzicht
TaskMasterApp is een demo-project met een eenvoudige takenlijst, detailweergave en zoek/filters. De data komt uit een fake API-laag zodat de app voelt als een echte client-server-flow (inclusief kleine latency). Authenticatie is bewust minimaal gehouden: met gebruikersnaam **Test** en wachtwoord **Test** kun je inloggen om de taakdetails te bekijken.

## Belangrijke onderdelen
- **FakeApiService** (`src/app/features/task/services/fake-api.service.ts`): simuleert REST-acties (GET/POST/PATCH/DELETE/toggle) op een in-memory lijst en voegt latency toe om netwerkgedrag na te bootsen.
- **TaskService** (`src/app/features/task/services/task.service.ts`): centrale laag voor state & selectie. Combineert de fake API met een geselecteerde task-id, zodat componenten reactief updates krijgen.
- **Zoeken & filters**: `TaskSearchComponent` stuurt filtercriteria naar `TaskListPage`, die RxJS combineert met de takenstroom. Een pipe markeert matches met een gouden rand.
- **Selectie & detail**: `TaskDetailPage` luistert naar de route-parameter en laadt bijpassende taken; skeletons tonen loading states zodat er geen “geen data” flash verschijnt tijdens latency.
- **Authenticatie**: `AuthService` houdt een in-memory sessie bij; `authGuard` beschermt alleen de detailroute (`/taken/:id`). De navigatie toont “Inloggen” of “Uitloggen” afhankelijk van de sessiestatus.
- **Loginpagina**: `src/app/features/auth/login.page.ts` bevat het loginformulier en verwijst terug naar de takenlijst na succesvol inloggen.

## Redenering achter keuzes
- **Fake API i.p.v. direct state muteren**: houdt de app dichter bij een echte client-architectuur en dwingt asynchrone codepaden af, zodat loading/skeletons getest worden.
- **RxJS voor filteren en selectie**: combineert streams (taken + filters + selectie) zonder imperative state. Dit maakt het eenvoudiger om UI’s consistent te houden bij updates.
- **Skeletons en “geen data”**: skeletons vangen de latency; “Geen taak gevonden” wordt alleen getoond als er echt geen taak is na laden.
- **Auth alleen op detail**: taakoverzicht blijft openbaar; detail vereist inloggen, zodat de guard een duidelijke gebruikersflow geeft zonder de lijst te verstoppen.
- **Eenvoudige credentials**: Test/Test versnelt demo’s; in een echte app vervang je dit door server-side authenticatie en tokens.

## Werken met het project
1. Installeer dependencies: `npm install`
2. Start dev server: `npm start` of `ng serve`
3. Navigeer naar `http://localhost:4200/taken` voor de lijst. Klik “Details” → wordt doorgestuurd naar login indien niet ingelogd.
4. Login met **Test / Test** om de taakdetails te zien.
5. Tests draaien: `ng test` (of `ng test --watch=false` voor eenmalig draaien).
