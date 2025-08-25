using Microsoft.AspNetCore.Mvc;

namespace Eproj.Controllers
{
    public class CourseController : Controller
    {
        public IActionResult Courses()
        {
            return View();
        }

        [HttpGet]
        public IActionResult Createcourses()
        {
            return View();
        }
        //[HttpPost]
        //public IActionResult Creatcourses()
        //{
        //    return View();
        //}
    }
}
