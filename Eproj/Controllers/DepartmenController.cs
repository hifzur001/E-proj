using Microsoft.AspNetCore.Mvc;

namespace Eproj.Controllers
{
    public class DepartmenController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
