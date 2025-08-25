using Microsoft.AspNetCore.Mvc;

namespace Eproj.Controllers
{
    public class FacultyController : Controller
    {
        public IActionResult Faculty()
        {
            return View();
        }

        [HttpGet]
        public IActionResult CreateFaculty()
        {
            return View();
        }

        //[HttpPost]
        //public IActionResult CreateFaculty()
        //{
        //    return View();
        //}
    }
}
