using Microsoft.AspNetCore.Mvc;

namespace Eproj.Controllers
{
    public class AdmissionController : Controller
    {
        [HttpGet]
        public IActionResult Apply()
        {
            return View();
        }

        //[HttpPost]
        //public IActionResult Apply()
        //{
        //    return View();
        //}

        public IActionResult FeeStructure()
        {
            return View();
        }

        [HttpGet]
        public IActionResult CreateFeeStructure()
        {
            return View();
        }

        //[HttpPost]
        //public IActionResult CreateFeeStructure()
        //{
        //    return View();
        //}
        [HttpGet]
        public IActionResult SearchStatus()
        {
            return View();
        }

        //[HttpPost]
        //public IActionResult SearchStatus()
        //{
        //    return View();
        //return RedirectToActionResult()
        //}

        public IActionResult status(string status)
        {
            return View();
        }
    }
}
