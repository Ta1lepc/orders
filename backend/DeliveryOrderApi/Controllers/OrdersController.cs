using DeliveryOrderApi.Data;
using DeliveryOrderApi.DTOs;
using DeliveryOrderApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace DeliveryOrderApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public OrdersController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Order>>> GetOrders()
        {
            var orders = await _context.Orders
                .OrderByDescending(o => o.CreatedAt)
                .ToListAsync();

            return Ok(orders);
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<Order>> GetOrderById(int id)
        {
            var order = await _context.Orders.FindAsync(id);

            if (order == null)
            {
                return NotFound($"Заказ с id={id} не найден");
            }

            return Ok(order);
        }

        [HttpPost]
        public async Task<ActionResult<Order>> CreateOrder(CreateOrderDto dto)
        {
            var order = new Order
            {
                SenderCity = dto.SenderCity,
                SenderAddress = dto.SenderAddress,
                ReceiverCity = dto.ReceiverCity,
                ReceiverAddress = dto.ReceiverAddress,
                Weight = dto.Weight,
                PickupDate = dto.PickupDate,
                CreatedAt = DateTime.UtcNow,
                OrderNumber = string.Empty
            };

            _context.Orders.Add(order);
            await _context.SaveChangesAsync();

            order.OrderNumber = $"ORD-{order.Id:D6}";
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetOrderById), new { id = order.Id }, order);
        }
    }
}
