using Microsoft.AspNetCore.Mvc;

namespace Eproj.Controllers
{
    public class FacilitiesController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
