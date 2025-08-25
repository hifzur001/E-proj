using System.Diagnostics;
using Eproj.Models;
using Microsoft.AspNetCore.Mvc;

namespace Eproj.Controllers
{
    public class HomeController : Controller
    {


        public IActionResult Index()
        {
            return View();
        }




        public IActionResult Courses()
        {
            return View();
        }

        //public IActionResult Index()
        //{
        //    return View();
        //}
    }
}
