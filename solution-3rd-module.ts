//Problem 4
function concatenateArrays<T>(...arrays: T[][]): T[] {
  let result: T[] = [];

  for (let i = 0; i < arrays.length; i++) {
    let currentArray = arrays[i];

    for (let j = 0; j < currentArray.length; j++) {
      let item = currentArray[j];
      result.push(item);
    }
  }

  return result;
}

let letters1 = ["a", "b"];
let letters2 = ["d"];
let combineLetters = concatenateArrays(letters1, letters2);
// console.log(combineLetters);

let nums1 = [90, 200];
let nums2 = [300, 40];
let nums3 = [50];
let combineNums = concatenateArrays(nums1, nums2, nums3);
// console.log(combineNums);

//problem 5
interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

function getPopularCourses(courses: Course[], minStudents: number): Course[] {
  let popularCourses: Course[] = [];

  for (let i = 0; i < courses.length; i++) {
    let singleCourse = courses[i];

    if (
      singleCourse.isPublished === true &&
      singleCourse.students >= minStudents
    ) {
      popularCourses.push(singleCourse);
    }
  }

  return popularCourses;
}

let allCourses: Course[] = [
  { title: "JavaScript Basics", students: 150, isPublished: true },
  { title: "Backend Project", students: 300, isPublished: false },
  { title: "CSS Flexbox", students: 60, isPublished: true },
  { title: "React for Beginners", students: 95, isPublished: true },
];

let minCount = 90;
let filteredResult = getPopularCourses(allCourses, minCount);

console.log(filteredResult);
