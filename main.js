// Obtenez le prénom du premier employé

// Nom de la fonction :getFirstEmployeeFirstName
// Saisir :employees
// Sortir :"Jean"
// Résultat attendu : Renvoie le prénom du premier employé du tableau

/*---------------------------------------------------------------------------*/
function getFirstEmployeeFirstName(employees){
  console.log(employees[0].firstName);
}
getFirstEmployeeFirstName(employees);


/*---------------------------------------------------------------------------*/
// Obtenez le nom de famille du dernier employé.
// Nom de la fonction :getLastEmployeeLastName
// Saisir :employees
// Sortir :"Leroy"
// Résultat attendu : Renvoie le nom de famille du dernier employé du tableau.
function getLastEmployeeLastName(employees){
        let longeur=employees.lenght;
        console.log(employees[longeur].lastName);
    
}
getLastEmployeeLastName(employees);