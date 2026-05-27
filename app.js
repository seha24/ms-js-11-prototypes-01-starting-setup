//----------------------------------------------------------------------------------------------------
//--------------------------
//-------------------------- 004 Introducing Prototypes
//--------------------------
//----------------------------------------------------------------------------------------------------
/*
class Person {
  name = 'Luffy';

  constructor(parameters) {
    this.age = 30;
  }

  greet() {
    console.log('I am ' + this.name + ' and I am ' + this.age + ' years old.');
  }
}


function Person() {
  this.age = 30;
  this.name = 'John';
  this.greet = function () {
    console.log('I am ' + this.name + ' and I am ' + this.age + ' years old.');
  };
}
console.dir(Person);

console.log('p1: ------------ ------------  ------------  ------------ ------------  ------------');

const p1 = new Person();
p1.greet();

console.log(p1.toString());
console.log(p1);
console.log(p1.__proto__ === Person.prototype);

console.log('p2: ------------ ------------  ------------  ------------ ------------  ------------');

Person.prototype = {
  printAge() {
    console.log(this.age);
  },
  printHello() {
    console.log("Hello i'm p2");
  },
};
const p2 = new Person();
p2.greet();
p2.printAge();
p2.printHello();
console.log(p2.toString());
console.log(p2);
console.log(p2.__proto__ === Person.prototype);
console.log(p2.__proto__);
console.log(p2.__proto__.__proto__);
// console.log(p2.__proto__.__proto__.__proto__); //null
// console.log(p2.__proto__.__proto__.__proto__.__proto__); //Error
*/

//--------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------

/*
console.log('p3: ------------ ------------  ------------  ------------ ------------  ------------');

class AgedPerson {
  printAge() {
    console.log(this.age);
  }
}

class Person extends AgedPerson {
  name = 'John';

  constructor(parameters) {
    super();
    this.age = 30;
  }

  greet() {
    console.log('I am ' + this.name + ' and I am ' + this.age + ' years old.');
  }
}

console.dir(Person);
const p3 = new Person();
p3.greet();
p3.printAge();
console.log(p3.__proto__);
*/

//--------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------

/*
console.log('p4: ------------ ------------  ------------  ------------ ------------  ------------');

function Person() {
  this.age = 30;
  this.name = 'John';
  this.greet = function () {
    console.log('I am ' + this.name + ' and I am ' + this.age + ' years old.');
  };
}

//--------> Override the __proto__  object
// Person.prototype = {
//   printAge() {
//     console.log(this.age);
//   },
// };

//--------> Don't override the __proto__  object
Person.prototype.printAge = function () {
  console.log(this.age);
};

console.dir(Person);
const p4 = new Person();
p4.greet();
p4.printAge();
console.log(p4.__proto__);

const p5 = new p4.__proto__.constructor();
console.log(p5);
*/

//----------------------------------------------------------------------------------------------------
//--------------------------
//-------------------------- 007 The Prototype Chain and the Global Object
//--------------------------
//----------------------------------------------------------------------------------------------------

/*
console.log('p6: ------------ ------------  ------------  ------------ ------------  ------------');

function Person() {
  this.age = 30;
  this.name = 'John';
  this.greet = function () {
    console.log('I am ' + this.name + ' and I am ' + this.age + ' years old.');
  };
}

Person.describe = function () {
  console.log('Creating persons...');
};

Person.prototype.printAge = function () {
  console.log(this.age);
};

console.dir(Person);

const p6 = new Person();
p6.greet();
p6.printAge();
console.log(p6);

console.log('<<------->>');
console.log(p6.__proto__);

console.log('<<------->>');
console.log(p6.toString());

console.log('<<------->>');
console.log(Object);

console.log('<<------->>');
console.dir(Object);

console.log('<<------->>');
console.dir(Object.prototype);

console.log('<<------->>');
console.dir(Object.prototype.__proto__);
*/

//----------------------------------------------------------------------------------------------------
//--------------------------
//-------------------------- 008 Classes & Prototypes
//--------------------------
//----------------------------------------------------------------------------------------------------
/*
class AgedPerson {
  constructor() {
    // console.log(this.name);  undefiend -> Will fail, name property is not already created!
  }

  printAge() {
    console.log(this.age);
  }
}

// class Person extends AgedPerson {
//   name = 'John';

//   constructor(parameters) {
//     super();
//     this.age = 30;
//   }

//   greet() {
//     console.log('I am ' + this.name + ' and I am ' + this.age + ' years old.');
//   }
// }

class Person {
  name = 'John';

  constructor(parameters) {
    this.age = 30;
  }

  // 1--
  // greet = () => {
  //   console.log('I am ' + this.name + ' and I am ' + this.age + ' years old.');
  // };

  // 2--
  greet = function () {
    console.log('I am ' + this.name + ' and I am ' + this.age + ' years old.');
  };
}

const p7 = new Person();
const p8 = new Person();
console.log('p7: ', p7);
console.log('p8: ', p8);
console.log('p7.__proto__ === p8.__proto__: ', p7.__proto__ === p8.__proto__);

// 1--
// const btn = document.addEventListener('click', p7.greet);

// 2--
const btn = document.addEventListener('click', p7.greet.bind(p7));

p7.greet();
p8.greet();
*/

//----------------------------------------------------------------------------------------------------
//--------------------------
//-------------------------- 011 Setting & Getting Prototypes
//--------------------------
//----------------------------------------------------------------------------------------------------

// const course = new Object();
const course = {
  title: 'javascript - the complete guide',
  rating: 5,
};

console.log(course.__proto__);

// console.log(Object.getPrototypeOf(course));
Object.setPrototypeOf(course, {
  // ...Object.getPrototypeOf(course),
  printRating: function () {
    console.log(`${this.rating}/5`);
  },
});

const student = Object.create(
  {
    printProgrss: function () {
      console.log(this.progress);
    },
  },
  { name: { configurable: true, enumerable: true, value: 'John', writable: true } }
);

// student.name = 'John';

Object.defineProperty(student, 'progress', { configurable: true, enumerable: true, value: 0.8, writable: true });

course.printRating();

console.log(student);
student.printProgrss();
console.log(student.progress);
console.log(student.name);

//--------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------
