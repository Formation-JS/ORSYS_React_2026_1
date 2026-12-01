# Intro à Immer dans le reducer de Redux

## State actuel dans Redux
```js
const reduxState = {
  lastname: 'dUck',
  firstname: 'Dellllaa',
  jobs: [
    {
      name: 'Dev',
      hireDate: '2020-01-01',
      tasks: [
        'Analyse',
        'Dev new app',
        'Formation'
      ]
    }
  ]
}
```

## Exemple 1 - Modification simple :)
### Action a traiter
```js
{
  type: 'rename',
  payload: {
    lastname: 'Duck',
    firstname: 'Della',
  }
}
```

### Traitement a faire dans le reducer
- Classic
```js
return {
  ...state,
  firstname: payload.firstname,
  lastname: payload.lastname.toUpperCase()
}
```

- Avec le toolkit → Utilisation de Immer
```js
state.firstname = payload.firstname;
state.lastname = payload.lastname.toUpperCase()
```

## Exemple 2 - Object imbriqué modifié
### Action à Traiter
```js
{
  name: 'newTaskForJob',
  payload: {
    name: 'Dev',
    task: 'Lead team'
  }
}
```

### Traitement a faire dans le reducer
- Classic
```js
return {
  ...state,
  jobs: state.jobs.map(job =>(
    job.name !== paylaod.name ? job : {
      ...job,
      tasks: [
        ...job.tasks,
        payload.task
      ]
    }
  ))
}
```

- Avec le toolkit → Utilisation de Immer
```js
const job = state.jobs.find(j => j.name === paylaod.name);
job.tasks.push(payload.task);
```