//  Topic Registry
import AdditionTablesPlayer from "./AdditionTablesPlayer";
import ColumnAdditionPlayer from "./ColumnAdditionPlayer";
import Lesson01MasteryPlayer from "./Lesson01MasteryPlayer";
import ExtraCredit01Player from "./ExtraCredit01Player";
import MissingDigitPlayer from "./MissingDigitPlayer";
import Lesson02WarmupPlayer from "./Lesson02WarmupPlayer";
import ExtraCredit02Player from "./ExtraCredit02Player";
import Lesson03WarmupPlayer from "./Lesson03WarmupPlayer";
import ExtraCredit03Player from "./ExtraCredit03Player";
import Lesson04WarmupPlayer from "./Lesson04WarmupPlayer";
import ExtraCredit04Player from "./ExtraCredit04Player";
import Lesson05WarmupPlayer from "./Lesson05WarmupPlayer";
import ExtraCredit05Player from "./ExtraCredit05Player";
import Lesson06WarmupPlayer from "./Lesson06WarmupPlayer";
import ExtraCredit06Player from "./ExtraCredit06Player";
import Lesson07WarmupPlayer from "./Lesson07WarmupPlayer";
import ExtraCredit07Player from "./ExtraCredit07Player";
import Lesson08WarmupPlayer from "./Lesson08WarmupPlayer";
import ExtraCredit08Player from "./ExtraCredit08Player";
import Lesson09WarmupPlayer from "./Lesson09WarmupPlayer";
import ExtraCredit09Player from "./ExtraCredit09Player";
import Lesson10WarmupPlayer from "./Lesson10WarmupPlayer";
import ExtraCredit10Player from "./ExtraCredit10Player";
import Lesson11WarmupPlayer from "./Lesson11WarmupPlayer";
import ExtraCredit11Player from "./ExtraCredit11Player";
import Lesson12WarmupPlayer from "./Lesson12WarmupPlayer";
import ExtraCredit12Player from "./ExtraCredit12Player";
import Lesson13WarmupPlayer from "./Lesson13WarmupPlayer";
import ExtraCredit13Player from "./ExtraCredit13Player";
import Lesson14WarmupPlayer from "./Lesson14WarmupPlayer";
import ExtraCredit14Player from "./ExtraCredit14Player";
import Lesson15WarmupPlayer from "./Lesson15WarmupPlayer";
import ExtraCredit15Player from "./ExtraCredit15Player";
import Lesson16WarmupPlayer from "./Lesson16WarmupPlayer";
import ExtraCredit16Player from "./ExtraCredit16Player";
import Lesson17WarmupPlayer from "./Lesson17WarmupPlayer";
import ExtraCredit17Player from "./ExtraCredit17Player";
import Lesson18WarmupPlayer from "./Lesson18WarmupPlayer";
import ExtraCredit18Player from "./ExtraCredit18Player";
import Lesson19WarmupPlayer from "./Lesson19WarmupPlayer";
import ExtraCredit19Player from "./ExtraCredit19Player";
import Lesson20WarmupPlayer from "./Lesson20WarmupPlayer";
import ExtraCredit20Player from "./ExtraCredit20Player";
import Lesson21WarmupPlayer from "./Lesson21WarmupPlayer";
import ExtraCredit21Player from "./ExtraCredit21Player";
import Lesson22WarmupPlayer from "./Lesson22WarmupPlayer";
import ExtraCredit22Player from "./ExtraCredit22Player";
import Lesson23WarmupPlayer from "./Lesson23WarmupPlayer";
import ExtraCredit23Player from "./ExtraCredit23Player";
import SemesterSurveyPlayer from "./SemesterSurveyPlayer";
import ReviewHomework from "./ReviewHomework";
import Lesson02MasteryPlayer from "./Lesson02MasteryPlayer";
import SubtractionTablesPlayer from "./SubtractionTablesPlayer";
import TimesTablesPlayer from "./TimesTablesPlayer";
import TimesTablesPlayer45 from "./TimesTablesPlayer45";
import TimesTablesPlayer6 from "./TimesTablesPlayer6";
import TimesTablesPlayer7 from "./TimesTablesPlayer7";
import TimesTablesPlayer8 from "./TimesTablesPlayer8";
import TimesTablesPlayer9 from "./TimesTablesPlayer9";
import DivisionTablesPlayer from "./DivisionTablesPlayer";
import DivisionTablesPlayer67 from "./DivisionTablesPlayer67";
import DivisionTablesPlayer8 from "./DivisionTablesPlayer8";
import DivisionTablesPlayer9 from "./DivisionTablesPlayer9";
import Lesson03MasteryPlayer from "./Lesson03MasteryPlayer";
import Lesson04MasteryPlayer from "./Lesson04MasteryPlayer";
import Lesson05MasteryPlayer from "./Lesson05MasteryPlayer";
import Lesson06MasteryPlayer from "./Lesson06MasteryPlayer";
import Lesson07MasteryPlayer from "./Lesson07MasteryPlayer";
import Lesson08MasteryPlayer from "./Lesson08MasteryPlayer";
import Lesson09MasteryPlayer from "./Lesson09MasteryPlayer";
import Lesson10MasteryPlayer from "./Lesson10MasteryPlayer";
import Lesson11MasteryPlayer from "./Lesson11MasteryPlayer";
import Lesson12MasteryPlayer, { PerfectSquares12Player } from "./Lesson12MasteryPlayer";
import Lesson13MasteryPlayer, { PerfectSquares13Player } from "./Lesson13MasteryPlayer";
import Lesson14MasteryPlayer, { PerfectCubesPlayer14 } from "./Lesson14MasteryPlayer";
import Lesson15MasteryPlayer, { PerfectCubes2Player } from "./Lesson15MasteryPlayer";
import Lesson16MasteryPlayer, { MultZerosPlayer } from "./Lesson16MasteryPlayer";
import Lesson17MasteryPlayer, { DivZerosPlayer } from "./Lesson17MasteryPlayer";
import Lesson18MasteryPlayer, { DecMentalPlayer } from "./Lesson18MasteryPlayer";
import Lesson19MasteryPlayer, { FracDecDrillPlayer } from "./Lesson19MasteryPlayer";
import Lesson20MasteryPlayer, { DecConvDrillPlayer } from "./Lesson20MasteryPlayer";
import Lesson21MasteryPlayer, { RepDecDrillPlayer } from "./Lesson21MasteryPlayer";
import Lesson22MasteryPlayer, { FracEighthDrillPlayer } from "./Lesson22MasteryPlayer";
import Lesson23MasteryPlayer from "./Lesson23MasteryPlayer";

export const TOPICS = {
  "addition-tables-v1": {
    id: "addition-tables-v1",
    title: "Addition Table",
    description: "Master single-digit addition mentally and quickly.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 1,
    Player: AdditionTablesPlayer,
  },
  "subtraction-tables-v1": {
    id: "subtraction-tables-v1",
    title: "Subtraction Table",
    description: "Master single-digit subtraction mentally and quickly.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 2,
    Player: SubtractionTablesPlayer,
  },
  "times-tables-v1": {
    id: "times-tables-v1",
    title: "Times Table (2 & 3)",
    description: "Master the 2s and 3s times tables.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 3,
    Player: TimesTablesPlayer,
  },
  "lesson01-mastery-v1": {
    id: "lesson01-mastery-v1",
    title: "Classwork 1 (019)",
    description: "Column addition and subtraction mastery.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 4,
    Player: Lesson01MasteryPlayer,
  },
  "lesson01-ec-v1": {
    id: "lesson01-ec-v1",
    title: "Classwork 1 Extra Credit (019)",
    description: "Missing digit challenges: find hidden digits in column addition and subtraction problems.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 5,
    Player: MissingDigitPlayer,
  },
  "lesson02-warmup-v1": {
    id: "lesson02-warmup-v1",
    title: "Warmup 2 (019)",
    description: "Practice adding 3-4 numbers and subtracting with borrowing through zero before starting HW 2.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 5,
    Player: Lesson02WarmupPlayer,
  },
  "lesson02-ec-v1": {
    id: "lesson02-ec-v1",
    title: "Classwork 2 Extra Credit (019)",
    description: "Staircase shapes: find missing side sums and perimeters using opposite-side relationships.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 6,
    Player: ExtraCredit02Player,
  },
  "lesson03-warmup-v1": {
    id: "lesson03-warmup-v1",
    title: "Warmup 3 (019)",
    description: "Practice finding missing sides of L/T/U rectilinear shapes before starting Classwork 3.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 7,
    Player: Lesson03WarmupPlayer,
  },
  "lesson03-ec-v1": {
    id: "lesson03-ec-v1",
    title: "Classwork 3 Extra Credit (019)",
    description: "Find the area of a missing region in a divided shape.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 8,
    Player: ExtraCredit03Player,
  },
  "lesson04-warmup-v1": {
    id: "lesson04-warmup-v1",
    title: "Warmup 4 (019)",
    description: "Practice 3x2 digit column multiplication and 4-digit long division before Classwork 4.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 9,
    Player: Lesson04WarmupPlayer,
  },
  "lesson04-ec-v1": {
    id: "lesson04-ec-v1",
    title: "Classwork 4 Extra Credit (019)",
    description: "Insert parentheses to make equations true, and compare nth root expressions.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 10,
    Player: ExtraCredit04Player,
  },
  "lesson05-warmup-v1": {
    id: "lesson05-warmup-v1",
    title: "Warmup 5 (019)",
    description: "Practice division with zero and long division (4-digit divided by 2-5) before Classwork 5.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 11,
    Player: Lesson05WarmupPlayer,
  },
  "lesson05-ec-v1": {
    id: "lesson05-ec-v1",
    title: "Classwork 5 Extra Credit (019)",
    description: "Signed number word problems and fill-in-the-blank equations.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 12,
    Player: ExtraCredit05Player,
  },
  "lesson06-warmup-v1": {
    id: "lesson06-warmup-v1",
    title: "Warmup 6 (019)",
    description: "Signed number arithmetic and rewriting powers as repeated multiplication.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 13,
    Player: Lesson06WarmupPlayer,
  },
  "lesson06-ec-v1": {
    id: "lesson06-ec-v1",
    title: "Classwork 6 Extra Credit (019)",
    description: "Nested distributive property and multiplying variable expressions with exponents.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 14,
    Player: ExtraCredit06Player,
  },
  "lesson07-warmup-v1": {
    id: "lesson07-warmup-v1",
    title: "Warmup 7 (019)",
    description: "Order of operations with exponents/roots and simplifying variable products.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 15,
    Player: Lesson07WarmupPlayer,
  },
  "lesson07-ec-v1": {
    id: "lesson07-ec-v1",
    title: "Classwork 7 Extra Credit (019)",
    description: "Order of operations with zero/undefined division and integer roots of 4-digit numbers.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 16,
    Player: ExtraCredit07Player,
  },
  "lesson08-warmup-v1": {
    id: "lesson08-warmup-v1",
    title: "Warmup 8 (019)",
    description: "Review division with zero and all 8 signed arithmetic forms.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 17,
    Player: Lesson08WarmupPlayer,
  },
  "lesson08-ec-v1": {
    id: "lesson08-ec-v1",
    title: "Classwork 8 Extra Credit (019)",
    description: "Speed, distance, and time word problems with unit conversions across 12 contexts.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 18,
    Player: ExtraCredit08Player,
  },
  "lesson09-warmup-v1": {
    id: "lesson09-warmup-v1",
    title: "Warmup 9 (019)",
    description: "Perimeter of L-shaped figures and solving x squared equals a.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 19,
    Player: Lesson09WarmupPlayer,
  },
  "lesson09-ec-v1": {
    id: "lesson09-ec-v1",
    title: "Classwork 9 Extra Credit (019)",
    description: "Match equations to solution types, and solve rectangle perimeter word problems.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 20,
    Player: ExtraCredit09Player,
  },
  "lesson10-warmup-v1": {
    id: "lesson10-warmup-v1",
    title: "Warmup 10 (019)",
    description: "Solve x squared equals a (two at once) and linear equations ax plus b equals c.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 21,
    Player: Lesson10WarmupPlayer,
  },
  "lesson10-ec-v1": {
    id: "lesson10-ec-v1",
    title: "Classwork 10 Extra Credit (019)",
    description: "Complex nested equation solving and average word problems across 12 contexts.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 22,
    Player: ExtraCredit10Player,
  },
  "lesson11-warmup-v1": {
    id: "lesson11-warmup-v1",
    title: "Warmup 11 (019)",
    description: "Evaluate three signed expressions and simplify a complex fraction.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 23,
    Player: Lesson11WarmupPlayer,
  },
  "lesson11-ec-v1": {
    id: "lesson11-ec-v1",
    title: "Classwork 11 Extra Credit (019)",
    description: "Two objects meeting word problems and third-degree polynomial evaluation.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 24,
    Player: ExtraCredit11Player,
  },
  "lesson12-warmup-v1": {
    id: "lesson12-warmup-v1",
    title: "Warmup 12 (019)",
    description: "Long division with zero placeholder and all 8 signed arithmetic forms at once.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 25,
    Player: Lesson12WarmupPlayer,
  },
  "lesson12-ec-v1": {
    id: "lesson12-ec-v1",
    title: "Classwork 12 Extra Credit (019)",
    description: "Multi-step signed arithmetic and linear inequalities with variables on both sides.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 26,
    Player: ExtraCredit12Player,
  },
  "lesson13-warmup-v1": {
    id: "lesson13-warmup-v1",
    title: "Warmup 13 (019)",
    description: "Prime factorization and mixed divisibility review (all 7 rules).",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 27,
    Player: Lesson13WarmupPlayer,
  },
  "lesson13-ec-v1": {
    id: "lesson13-ec-v1",
    title: "Classwork 13 Extra Credit (019)",
    description: "GCF of three 2-digit numbers, then LCM of three 2-digit numbers where each pair shares a factor.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 28,
    Player: ExtraCredit13Player,
  },
  "lesson14-warmup-v1": {
    id: "lesson14-warmup-v1",
    title: "Warmup 14 (019)",
    description: "Fraction word problems (dividing a whole into parts) and GCF of two numbers.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 29,
    Player: Lesson14WarmupPlayer,
  },
  "lesson14-ec-v1": {
    id: "lesson14-ec-v1",
    title: "Classwork 14 Extra Credit (019)",
    description: "Reduce large 7-smooth fractions and solve proportional equations a/x = x/b.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 30,
    Player: ExtraCredit14Player,
  },
  "lesson15-warmup-v1": {
    id: "lesson15-warmup-v1",
    title: "Warmup 15 (019)",
    description: "LCM of two numbers and converting a fraction to a specific denominator.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 31,
    Player: Lesson15WarmupPlayer,
  },
  "lesson15-ec-v1": {
    id: "lesson15-ec-v1",
    title: "Extra Credit 15 (019)",
    description: "Subtract mixed numbers with different denominators (negative results).",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 32,
    Player: ExtraCredit15Player,
  },
  "lesson16-warmup-v1": {
    id: "lesson16-warmup-v1",
    title: "Warmup 16 (019)",
    description: "Simplifying fractions and adding/subtracting fractions with shared factors in denominators.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 33,
    Player: Lesson16WarmupPlayer,
  },
  "lesson16-ec-v1": {
    id: "lesson16-ec-v1",
    title: "Extra Credit 16 (019)",
    description: "Perimeter and area of rectangles with fraction and mixed number sides.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 34,
    Player: ExtraCredit16Player,
  },
  "lesson17-warmup-v1": {
    id: "lesson17-warmup-v1",
    title: "Warmup 17 (019)",
    description: "LCM of four numbers and the product rule for exponents.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 35,
    Player: Lesson17WarmupPlayer,
  },
  "lesson17-ec-v1": {
    id: "lesson17-ec-v1",
    title: "Extra Credit 17 (019)",
    description: "Catch-up speed problems with unit conversion and integer computation.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 36,
    Player: ExtraCredit17Player,
  },
  "lesson18-warmup-v1": {
    id: "lesson18-warmup-v1",
    title: "Warmup 18 (019)",
    description: "Whole number place value and solving equations with fractions.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 37,
    Player: Lesson18WarmupPlayer,
  },
  "lesson18-ec-v1": {
    id: "lesson18-ec-v1",
    title: "Extra Credit 18 (019)",
    description: "Adding metric lengths and perimeter and area with mixed metric units.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 38,
    Player: ExtraCredit18Player,
  },
  "lesson19-warmup-v1": {
    id: "lesson19-warmup-v1",
    title: "Warmup 19 (019)",
    description: "Multiplying decimals and long division with remainders as fractions.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 39,
    Player: Lesson19WarmupPlayer,
  },
  "lesson19-ec-v1": {
    id: "lesson19-ec-v1",
    title: "Extra Credit 19 (019)",
    description: "Missing side from area with decimal division, and equations mixing decimals and fractions.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 40,
    Player: ExtraCredit19Player,
  },
  "lesson20-warmup-v1": {
    id: "lesson20-warmup-v1",
    title: "Warmup 20 (019)",
    description: "Multiplying and dividing mixed numbers, and dividing by a decimal.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 41,
    Player: Lesson20WarmupPlayer,
  },
  "lesson20-ec-v1": {
    id: "lesson20-ec-v1",
    title: "Extra Credit 20 (019)",
    description: "Proportion word problems a:x = x:b and area with sides in different metric units.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 42,
    Player: ExtraCredit20Player,
  },
  "lesson21-warmup-v1": {
    id: "lesson21-warmup-v1",
    title: "Warmup 21 (019)",
    description: "Fractions with denominators 3, 6, 9, 11 as repeating decimals, and multiplying and dividing mixed numbers.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 43,
    Player: Lesson21WarmupPlayer,
  },
  "lesson21-ec-v1": {
    id: "lesson21-ec-v1",
    title: "Extra Credit 21 (019)",
    description: "Perimeter and area with mixed metric units, and Egyptian fractions.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 44,
    Player: ExtraCredit21Player,
  },
  "lesson22-warmup-v1": {
    id: "lesson22-warmup-v1",
    title: "Warmup 22 (019)",
    description: "Multiplying and dividing decimals by 10, 100, 1000, and unit conversion factors.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 45,
    Player: Lesson22WarmupPlayer,
  },
  "lesson22-ec-v1": {
    id: "lesson22-ec-v1",
    title: "Extra Credit 22 (019)",
    description: "Equations with fractions and decimals, and order of operations with powers and roots.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 46,
    Player: ExtraCredit22Player,
  },
  "lesson23-warmup-v1": {
    id: "lesson23-warmup-v1",
    title: "Warmup 23 (019)",
    description: "Terminating decimals to fractions, and multiplying and dividing decimals by 10, 100, 1000.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 47,
    Player: Lesson23WarmupPlayer,
  },
  "lesson23-ec-v1": {
    id: "lesson23-ec-v1",
    title: "Extra Credit 23 (019)",
    description: "Percent of a percent and fraction of a percent word problems.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 48,
    Player: ExtraCredit23Player,
  },
  "semester-survey-fall2026-v1": {
    id: "semester-survey-fall2026-v1",
    course: "all",
    title: "End-of-Semester Survey",
    description: "Nine short questions about the warmups, classwork, extra credit and the GCA website.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 49,
    Player: SemesterSurveyPlayer,
  },
  "lesson02-mastery-v1": {
    id: "lesson02-mastery-v1",
    title: "Classwork 2 (019)",
    description: "Geometry mastery: segments, polygons, rectangles, squares, and composite shapes.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 6,
    Player: Lesson02MasteryPlayer,
  },
  "lesson03-mastery-v1": {
    id: "lesson03-mastery-v1",
    title: "Classwork 3 (019)",
    description: "Column multiplication, long division, and area mastery.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 7,
    Player: Lesson03MasteryPlayer,
  },
  "times-tables-45-v1": {
    id: "times-tables-45-v1",
    title: "Times Table (4 & 5)",
    description: "Master the 4s and 5s times tables.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 8,
    Player: TimesTablesPlayer45,
  },
  "times-tables-6-v1": {
    id: "times-tables-6-v1",
    title: "Times Table (6)",
    description: "Master the 6s times table.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 9,
    Player: TimesTablesPlayer6,
  },
  "times-tables-7-v1": {
    id: "times-tables-7-v1",
    title: "Times Table (7)",
    description: "Master the 7s times table.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 10,
    Player: TimesTablesPlayer7,
  },
  "times-tables-8-v1": {
    id: "times-tables-8-v1",
    title: "Times Table (8)",
    description: "Master the 8s times table.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 11,
    Player: TimesTablesPlayer8,
  },
  "times-tables-9-v1": {
    id: "times-tables-9-v1",
    title: "Times Table (9)",
    description: "Master the 9s times table.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 12,
    Player: TimesTablesPlayer9,
  },
  "division-tables-v1": {
    id: "division-tables-v1",
    title: "Division Tables (2-5)",
    description: "Master dividing by 2, 3, 4, and 5.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 13,
    Player: DivisionTablesPlayer,
  },
  "division-tables-67-v1": {
    id: "division-tables-67-v1",
    title: "Division Tables (6-7)",
    description: "Master dividing by 6 and 7.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 14,
    Player: DivisionTablesPlayer67,
  },
  "division-tables-8-v1": {
    id: "division-tables-8-v1",
    title: "Division Tables (8)",
    description: "Master dividing by 8.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 15,
    Player: DivisionTablesPlayer8,
  },
  "division-tables-9-v1": {
    id: "division-tables-9-v1",
    title: "Division Tables (9)",
    description: "Master dividing by 9.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 16,
    Player: DivisionTablesPlayer9,
  },
  "lesson04-mastery-v1": {
    id: "lesson04-mastery-v1",
    title: "Classwork 4 (019)",
    description: "Exponents, square roots, cube roots, order of operations, and variable expressions.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 12,
    Player: Lesson04MasteryPlayer,
  },
  "lesson05-mastery-v1": {
    id: "lesson05-mastery-v1",
    title: "Classwork 5 (019)",
    description: "Comparing signed numbers, absolute value, multiple minus signs, and signed operations.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 13,
    Player: Lesson05MasteryPlayer,
  },
  "lesson06-mastery-v1": {
    id: "lesson06-mastery-v1",
    title: "Classwork 6 (019)",
    description: "Multiple signed numbers, distributive property, combining like terms, product rule.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 14,
    Player: Lesson06MasteryPlayer,
  },
  "lesson07-mastery-v1": {
    id: "lesson07-mastery-v1",
    title: "Classwork 7 (019)",
    description: "Sign of products, negative base powers, roots of negatives, signed OoO and variable expressions.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 16,
    Player: Lesson07MasteryPlayer,
  },
  "lesson08-mastery-v1": {
    id: "lesson08-mastery-v1",
    title: "Classwork 8 (019)",
    description: "Expression vs equation, identifying solutions, one-step equations, and speed/distance/time.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 17,
    Player: Lesson08MasteryPlayer,
  },
  "lesson09-mastery-v1": {
    id: "lesson09-mastery-v1",
    title: "Classwork 9 (019)",
    description: "Rectangle perimeter/missing side, two-step equations, distributive property, and power equations.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 18,
    Player: Lesson09MasteryPlayer,
  },
  "lesson10-mastery-v1": {
    id: "lesson10-mastery-v1",
    title: "Classwork 10 (019)",
    description: "Linear equations with simplification, variables on both sides, no solution, and radical equations.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 19,
    Player: Lesson10MasteryPlayer,
  },
  "lesson11-mastery-v1": {
    id: "lesson11-mastery-v1",
    title: "Classwork 11 (019)",
    description: "Checking solutions, one-step and two-step inequalities, special cases, and mixed practice.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 20,
    Player: Lesson11MasteryPlayer,
  },
  "perfect-squares-12-v1": {
    id: "perfect-squares-12-v1",
    title: "Perfect Squares (11-15)",
    description: "Memorize and drill perfect squares from 11 to 15.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 21,
    Player: PerfectSquares12Player,
  },
  "perfect-squares-13-v1": {
    id: "perfect-squares-13-v1",
    title: "Perfect Squares (16-20)",
    description: "Memorize and drill perfect squares 16-20, then review all 11-20.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 23,
    Player: PerfectSquares13Player,
  },
  "lesson13-mastery-v1": {
    id: "lesson13-mastery-v1",
    title: "Classwork 13 (019)",
    description: "Factors, multiples, GCF, LCM, and word problems.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 24,
    Player: Lesson13MasteryPlayer,
  },
  "perfect-cubes-v1": {
    id: "perfect-cubes-v1",
    title: "Perfect Cubes (1-5)",
    description: "Memorize and drill perfect cubes 1- through 5-.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 25,
    Player: PerfectCubesPlayer14,
  },
  "perfect-cubes-2-v1": {
    id: "perfect-cubes-2-v1",
    title: "Perfect Cubes (6-10)",
    description: "Memorize and drill perfect cubes 6-10, then review all 1-10.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 27,
    Player: PerfectCubes2Player,
  },
  "mult-zeros-v1": {
    id: "mult-zeros-v1",
    title: "Multiplying with Zeros",
    description: "Tutorial and 8-second timed drill, 3 in a row.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 29,
    Player: MultZerosPlayer,
  },
  "div-zeros-v1": {
    id: "div-zeros-v1",
    title: "Division with Zeros",
    description: "Tutorial and 8-second timed drill, 3 in a row.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 31,
    Player: DivZerosPlayer,
  },
  "dec-mental-v1": {
    id: "dec-mental-v1",
    title: "Decimal x 10 / 100 / 1000",
    description: "6-second timed drill: multiply or divide decimals by powers of 10.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 33,
    Player: DecMentalPlayer,
  },
  "frac-dec-drill-v1": {
    id: "frac-dec-drill-v1",
    title: "Fraction-Decimal Conversions",
    description: "Memorize then drill: 1/2, 1/4, 1/5, 1/10. 5-second timer, 2 correct each.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 35,
    Player: FracDecDrillPlayer,
  },
  "dec-conv-drill-v1": {
    id: "dec-conv-drill-v1",
    title: "Decimal Conversions: 1/20, 1/25, 1/50, 1/100",
    description: "Memorize then drill: 5s timer, 2 correct each.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 37,
    Player: DecConvDrillPlayer,
  },
  "rep-dec-drill-v1": {
    id: "rep-dec-drill-v1",
    title: "Repeating Decimals: 1/3, 1/6, 1/9",
    description: "Memorize then drill: 5s timer, 2 correct each.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 39,
    Player: RepDecDrillPlayer,
  },
  "frac-eighth-drill-v1": {
    id: "frac-eighth-drill-v1",
    title: "Decimal Conversions: 1/8 and 1/12",
    description: "Memorize then drill: 5s timer, 2 correct each.",
    subject: "math", gradeLevel: "6+", icon: "", type: "drill", status: "published", order: 41,
    Player: FracEighthDrillPlayer,
  },
  "lesson23-mastery-v1": {
    id: "lesson23-mastery-v1",
    title: "Classwork 23 (019)",
    description: "Percent to fraction, fraction to percent, percent/decimal, percent of a number, word problems.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 43,
    Player: Lesson23MasteryPlayer,
  },
  "lesson22-mastery-v1": {
    id: "lesson22-mastery-v1",
    title: "Classwork 22 (019)",
    description: "Metric mass/volume, cm3-mL-g, dimensional analysis, velocity conversions.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 42,
    Player: Lesson22MasteryPlayer,
  },
  "lesson21-mastery-v1": {
    id: "lesson21-mastery-v1",
    title: "Classwork 21 (019)",
    description: "Repeating decimals to fractions: single-digit, two-digit, mixed, and combined review.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 40,
    Player: Lesson21MasteryPlayer,
  },
  "lesson20-mastery-v1": {
    id: "lesson20-mastery-v1",
    title: "Classwork 20 (019)",
    description: "Writing ratios, simplifying ratios, missing term in proportion.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 38,
    Player: Lesson20MasteryPlayer,
  },
  "lesson19-mastery-v1": {
    id: "lesson19-mastery-v1",
    title: "Classwork 19 (019)",
    description: "Decimal division, fraction-to-decimal, divide by decimal, decimal equations.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 36,
    Player: Lesson19MasteryPlayer,
  },
  "lesson18-mastery-v1": {
    id: "lesson18-mastery-v1",
    title: "Classwork 18 (019)",
    description: "Place value, decimal-fraction conversion, operations, and metric length.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 34,
    Player: Lesson18MasteryPlayer,
  },
  "lesson17-mastery-v1": {
    id: "lesson17-mastery-v1",
    title: "Classwork 17 (019)",
    description: "Quotient rule, factoring GCF, and solving equations with fractional coefficients.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 32,
    Player: Lesson17MasteryPlayer,
  },
  "lesson16-mastery-v1": {
    id: "lesson16-mastery-v1",
    title: "Classwork 16 (019)",
    description: "Multiplying and dividing fractions, reciprocals, mixed numbers, and mixed operations.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 30,
    Player: Lesson16MasteryPlayer,
  },
  "lesson15-mastery-v1": {
    id: "lesson15-mastery-v1",
    title: "Classwork 15 (019)",
    description: "Adding and subtracting fractions - common denominators, different denominators, mixed numbers.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 28,
    Player: Lesson15MasteryPlayer,
  },
  "lesson14-mastery-v1": {
    id: "lesson14-mastery-v1",
    title: "Classwork 14 (019)",
    description: "Fraction pictures, classification, number lines, conversions, equivalent fractions, and reducing.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 26,
    Player: Lesson14MasteryPlayer,
  },
  "lesson12-mastery-v1": {
    id: "lesson12-mastery-v1",
    title: "Classwork 12 (019)",
    description: "Perfect squares 11-15, divisibility rules, prime/composite, and prime factorization.",
    subject: "math", gradeLevel: "6+", icon: "", type: "mastery", status: "published", order: 22,
    Player: Lesson12MasteryPlayer,
  },
  "review-homework-v1": {
    id: "review-homework-v1",
    title: "Final Exam Review",
    description: "Practice all 44 final exam topics at your own pace. No grade - just build your streak on each question type.",
    subject: "math", gradeLevel: "6+", icon: "", type: "homework", status: "published", order: 44,
    Player: ReviewHomework,
  },
  "column-addition-v1": {
    id: "column-addition-v1",
    title: "Column Addition",
    description: "Learn to add multi-digit numbers using column addition.",
    subject: "math", gradeLevel: "6+", icon: "", type: "guided-practice", status: "published", order: 45,
    Player: ColumnAdditionPlayer,
  },
  "lesson01-extra-credit-v1": {
    id: "lesson01-extra-credit-v1",
    title: "Missing Digit Challenge",
    description: "Find the missing digit in column addition and subtraction problems.",
    subject: "math", gradeLevel: "6+", icon: "", type: "extra-credit", status: "published", order: 46,
    Player: ExtraCredit01Player,
  },
};

export function getTopic(id) { return TOPICS[id] || null; }
// Courses. A topic with no course belongs to FNMT 019; course "all" shows in every course.
export const COURSES = [
  { id: "019", name: "FNMT 019" },
  { id: "141", name: "FNMT 141" },
];
export const DEFAULT_COURSE = "019";
export function topicCourse(t) { return (t && t.course) || DEFAULT_COURSE; }
export function classCourse(cls) { return (cls && cls.course) || DEFAULT_COURSE; }
export function courseName(id) { const c = COURSES.find(x => x.id === id); return c ? c.name : "FNMT " + id; }
export function topicInCourse(t, course) { return !course || (t && t.course === "all") || topicCourse(t) === course; }
export function getPublishedTopics(course) { return Object.values(TOPICS).filter(t => t.status === "published" && topicInCourse(t, course)); }
export function getAllTopics() { return Object.values(TOPICS); }
