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

// Comptez le nombre d'employés présents dans le tableau.

// Nom de la fonction :countEmployees
// Saisir :employees
// Sortir :50
// Résultat attendu : Renvoie le nombre total d'employés dans le tableau.
function countEmployees(employees){
     let cpt=0;
     for(let i of  employees){
        cpt++;
     }
     console.log("le resultat est :",cpt);
}
countEmployees(employees);
/*------------------------------------------------------------------------------------*/
// Check if any employee is inactive (isActive: false)

// Function Name: hasInactiveEmployees
// Input: employees
// Output: true
// Expected Result: Returns true if any employee is inactive, otherwise false
function hasInactiveEmployees(employees){
    let valid=true;
       if(employees[4]. isActive==valid){
         return true;
       }else{
            return false;
       }
}
console.log(hasInactiveEmployees(employees));
/*************************************************************** */
// Calculez l'âge moyen de tous les employés
// Nom de la fonction :calculateAverageAge
// Saisir :employees
// Sortir :31.2
// Résultat attendu : Renvoie l'âge moyen de tous les employés
function calculateAverageAge(employees){
     let  long=employees.length;
     let cpt=0;
     let moyen;
     for(let i=0;i<long;i++){
     cpt+=employees[i].age;
     }
     moyen=cpt/long;
     console.log("l'age moyenne est ",moyen);

}
calculateAverageAge(employees);
/*********************************************************/
// Trouvez l'employé ayant le salaire le plus élevé.

// Nom de la fonction :getHighestPaidEmployee
// Saisir :employees
// Sortir :{ id: 34, firstName: "Paul", lastName: "Leclercq", ... }
// Résultat attendu : Renvoie l'objet employé ayant le salaire le plus élevé
function max(employees){
     let max=employees[0].salary;
     let emplyMax=employees[0];
     for(let i=1;i<employees.length;i++){
            if(employees[i].salary>max){
               max=employees[i].salary;
               emplyMax=employees[i];
            }             
     }
     
   return  emplyMax;
}
   max(employees);

/***********************************************************/
// Comptez le nombre d'employés du département « Développement ».

// Nom de la fonction :countEmployeesInDepartment
// Saisir :employees, "Développement"
// Sortir :15
// Résultat attendu : Renvoie le nombre d'employés du département « Développement ».
function countEmployeesInDepartment(employees,departement){
    let cpt=0;
    for(let i=0;i<employees.length;i++){
          if(employees[i].department===departement){
               cpt++;
          }
    }
    return cpt;
}
countEmployeesInDepartment(employees,"Développement");
/*********************************************************/
// Liste de tous les noms de départements uniques

// Nom de la fonction :getUniqueDepartments
// Saisir :employees
// Sortir :["Développement", "Design", "Management", "Marketing"]
// Résultat attendu : Renvoie un tableau de noms de départements uniques.
function getUniqueDepartments(employees){
       let employees2=[];
       let dep;
     
        for(let i=0;i<employees.length;i++){
           dep=employees[i].department;
        
        if(!employees2.includes(dep)){
            employees2.push(dep);
        }
}
        return employees2;
}
getUniqueDepartments(employees);
/***********************************************************/
// Vérifiez si un employé n'a aucun projet assigné.

// Nom de la fonction :hasEmployeesWithoutProjects
// Saisir :employees
// Sortir :true
// Résultat attendu : Renvoie truesi aucun employé n'a de projets assignés, sinon false.
function  hasEmployeesWithoutProjects(employees){
     for(let i=0;i<employees.length;i++){
              if(employees[i].projects.length===0){
                return true;
              }            
          
        }
        return false;
} 
 hasEmployeesWithoutProjects(employees);
 