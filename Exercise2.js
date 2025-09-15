 let users = [
      { id: 1, name: "Alice" },
      { id: 2, name: "Bob" }
    ];
    let names = users.map(user => user.name);
    console.log(names);
    document.getElementById('names').innerHTML = "Names: " + names.join(", ");

  
    let people1 = [
      { name: "Tom", age: 16 },
      { name: "Jerry", age: 18 },
      { name: "Spike", age: 22 }
    ];
    let adults = people1.filter(person => person.age >= 18);
    console.log(adults);
    document.getElementById('adults').innerHTML = "Adults: " + 
      adults.map(a => `${a.name} (${a.age})`).join(", ");

  
    let people2 = [
      { name: "Alice", age: 25 },
      { name: "Bob", age: 32 },
      { name: "Charlie", age: 29 }
    ];
    let oldest = people2.reduce((oldestSoFar, current) => {
      return (current.age > oldestSoFar.age) ? current : oldestSoFar;
    });
    console.log(oldest);
    document.getElementById('oldest').innerHTML = 
      `Oldest: ${oldest.name} (${oldest.age})`;