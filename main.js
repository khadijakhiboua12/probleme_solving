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
        
        console.log(employees[49].lastName);
    
}
getLastEmployeeLastName(employees);
/*----------------------------------------------------------------------------*/
// Obtenez le service de l'employé dont l'identifiant est le 5

// Nom de la fonction :getEmployeeDepartmentById
// Saisir :employees, 5
// Sortir :"Marketing"
// Résultat attendu : Renvoie le département de l'employé dont l'ID est 5.

function getEmployeeDepartmentById(employees,idD){
        
       console.log(employees[idD].department);
}
     getEmployeeDepartmentById(employees,4);

/*----------------------------------------------------------------------------*/

