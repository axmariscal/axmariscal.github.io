// Mobile Brick Breaker Game
// Main game class

class BrickBreaker {
    constructor(canvasId) {
      // Get the canvas and context
      this.canvas = document.getElementById(canvasId);
      this.ctx = this.canvas.getContext('2d');
      
      // Make the canvas fill the screen
      this.resizeCanvas();
      window.addEventListener('resize', () => this.resizeCanvas());
      
      // Game elements
      this.paddle = {
        width: this.canvas.width * 0.2,
        height: 20,
        x: this.canvas.width / 2 - (this.canvas.width * 0.2) / 2,
        speed: 8
      };
      
      this.ball = {
        radius: 10,
        x: this.canvas.width / 2,
        y: this.canvas.height - 30 - 10,
        dx: 5,
        dy: -5
      };
      
      // Bricks configuration
      this.brickRowCount = 5;
      this.brickColumnCount = 9;
      this.brickWidth = this.canvas.width / this.brickColumnCount - 4;
      this.brickHeight = 20;
      this.brickPadding = 3;
      this.brickOffsetTop = 40;
      this.brickOffsetLeft = 2;
      
      // Create bricks
      this.bricks = [];
      this.initBricks();
      
      // Game state
      this.score = 0;
      this.lives = 3;
      this.isPlaying = false;
      
      // Control states
      this.rightPressed = false;
      this.leftPressed = false;
      this.touchX = null;
      
      // Set up event listeners
      this.setupEventListeners();
    }
    
    resizeCanvas() {
      // Set canvas to full window width, appropriate height
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight * 0.8;
      
      // Recalculate paddle and brick dimensions based on new size
      this.paddle.width = this.canvas.width * 0.2;
      this.paddle.x = this.canvas.width / 2 - this.paddle.width / 2;
      
      this.brickWidth = this.canvas.width / this.brickColumnCount - 4;
      
      // Reinitialize bricks if they exist
      if (this.bricks.length > 0) {
        this.initBricks();
      }
    }
    
    initBricks() {
      this.bricks = [];
      for (let c = 0; c < this.brickColumnCount; c++) {
        this.bricks[c] = [];
        for (let r = 0; r < this.brickRowCount; r++) {
          // Different colors for different rows
          let colors = ['#FF5733', '#33FF57', '#3357FF', '#F3FF33', '#FF33F3'];
          this.bricks[c][r] = { 
            x: 0, 
            y: 0, 
            status: 1, 
            color: colors[r % colors.length] 
          };
        }
      }
    }
    
    setupEventListeners() {
      // Keyboard controls
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Right' || e.key === 'ArrowRight') {
          this.rightPressed = true;
        } else if (e.key === 'Left' || e.key === 'ArrowLeft') {
          this.leftPressed = true;
        } else if (e.key === ' ' || e.key === 'Spacebar') {
          if (!this.isPlaying) {
            this.isPlaying = true;
          }
        }
      });
      
      document.addEventListener('keyup', (e) => {
        if (e.key === 'Right' || e.key === 'ArrowRight') {
          this.rightPressed = false;
        } else if (e.key === 'Left' || e.key === 'ArrowLeft') {
          this.leftPressed = false;
        }
      });
      
      // Touch controls
      this.canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        // Explicitly set isPlaying to true on any touch
        if (!this.isPlaying) {
          console.log("Game started via touchstart");
          this.isPlaying = true;
        }
        this.touchX = e.touches[0].clientX;
      });
      
      this.canvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        if (this.touchX !== null) {
          const touchDiff = e.touches[0].clientX - this.touchX;
          this.paddle.x += touchDiff;
          
          // Keep paddle within canvas
          if (this.paddle.x < 0) {
            this.paddle.x = 0;
          } else if (this.paddle.x + this.paddle.width > this.canvas.width) {
            this.paddle.x = this.canvas.width - this.paddle.width;
          }
          
          this.touchX = e.touches[0].clientX;
        }
      });
      
      this.canvas.addEventListener('touchend', () => {
        this.touchX = null;
      });
      
      // Click/Tap to start - more robust version
      this.canvas.addEventListener('click', (e) => {
        e.preventDefault();
        if (!this.isPlaying) {
          console.log("Game started via click");
          this.isPlaying = true;
        }
      });
      
      // Additional touchend listener specifically for starting
      this.canvas.addEventListener('touchend', (e) => {
        e.preventDefault();
        if (!this.isPlaying) {
          console.log("Game started via touch");
          this.isPlaying = true;
        }
      });
    }
    
    drawBall() {
      this.ctx.beginPath();
      this.ctx.arc(this.ball.x, this.ball.y, this.ball.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = "#0095DD";
      this.ctx.fill();
      this.ctx.closePath();
    }
    
    drawPaddle() {
      this.ctx.beginPath();
      this.ctx.rect(this.paddle.x, this.canvas.height - this.paddle.height, this.paddle.width, this.paddle.height);
      this.ctx.fillStyle = "#0095DD";
      this.ctx.fill();
      this.ctx.closePath();
    }
    
    drawBricks() {
      for (let c = 0; c < this.brickColumnCount; c++) {
        for (let r = 0; r < this.brickRowCount; r++) {
          if (this.bricks[c][r].status === 1) {
            const brickX = (c * (this.brickWidth + this.brickPadding)) + this.brickOffsetLeft;
            const brickY = (r * (this.brickHeight + this.brickPadding)) + this.brickOffsetTop;
            this.bricks[c][r].x = brickX;
            this.bricks[c][r].y = brickY;
            
            this.ctx.beginPath();
            this.ctx.rect(brickX, brickY, this.brickWidth, this.brickHeight);
            this.ctx.fillStyle = this.bricks[c][r].color;
            this.ctx.fill();
            this.ctx.closePath();
          }
        }
      }
    }
    
    drawScore() {
      this.ctx.font = '18px Arial';
      this.ctx.fillStyle = '#0095DD';
      this.ctx.fillText(`Score: ${this.score}`, 8, 20);
    }
    
    drawLives() {
      this.ctx.font = '18px Arial';
      this.ctx.fillStyle = '#0095DD';
      this.ctx.fillText(`Lives: ${this.lives}`, this.canvas.width - 80, 20);
    }
    
    drawStartMessage() {
      if (!this.isPlaying) {
        this.ctx.font = '24px Arial';
        this.ctx.fillStyle = '#0095DD';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Tap or Press Space to Start', this.canvas.width / 2, this.canvas.height / 2);
        this.ctx.textAlign = 'left';
      }
    }
    
    collisionDetection() {
      for (let c = 0; c < this.brickColumnCount; c++) {
        for (let r = 0; r < this.brickRowCount; r++) {
          const brick = this.bricks[c][r];
          if (brick.status === 1) {
            if (
              this.ball.x > brick.x &&
              this.ball.x < brick.x + this.brickWidth &&
              this.ball.y > brick.y &&
              this.ball.y < brick.y + this.brickHeight
            ) {
              this.ball.dy = -this.ball.dy;
              brick.status = 0;
              this.score++;
              
              // Speed up slightly as the game progresses
              this.ball.dx *= 1.01;
              this.ball.dy *= 1.01;
              
              // Check if all bricks are cleared
              if (this.score === this.brickRowCount * this.brickColumnCount) {
                // Victory! Reset the game with more bricks
                alert('Congratulations! You win!');
                this.brickRowCount++;
                document.location.reload();
              }
            }
          }
        }
      }
    }
    
    moveBall() {
      if (!this.isPlaying) {
        // Keep the ball on the paddle before game starts
        this.ball.x = this.paddle.x + this.paddle.width / 2;
        this.ball.y = this.canvas.height - this.paddle.height - this.ball.radius;
        return;
      }
      
      // Debug: ensure we're actually moving the ball when the game is playing
      // console.log("Moving ball, dx: " + this.ball.dx + ", dy: " + this.ball.dy);
      
      // Move the ball
      this.ball.x += this.ball.dx;
      this.ball.y += this.ball.dy;
      
      // Bounce off the walls
      if (
        this.ball.x + this.ball.radius > this.canvas.width ||
        this.ball.x - this.ball.radius < 0
      ) {
        this.ball.dx = -this.ball.dx;
      }
      
      // Bounce off the top
      if (this.ball.y - this.ball.radius < 0) {
        this.ball.dy = -this.ball.dy;
      }
      
      // Bounce off the paddle
      if (
        this.ball.y + this.ball.radius > this.canvas.height - this.paddle.height &&
        this.ball.x > this.paddle.x &&
        this.ball.x < this.paddle.x + this.paddle.width
      ) {
        // Change angle based on where the ball hits the paddle
        const hitPosition = (this.ball.x - this.paddle.x) / this.paddle.width;
        const angle = hitPosition * Math.PI - Math.PI / 2; // Map to -PI/2 to PI/2
        
        const speed = Math.sqrt(this.ball.dx * this.ball.dx + this.ball.dy * this.ball.dy);
        this.ball.dx = Math.cos(angle) * speed;
        this.ball.dy = -Math.abs(Math.sin(angle) * speed); // Ensure upward movement
      }
      
      // Ball goes below the bottom edge - lose a life
      if (this.ball.y + this.ball.radius > this.canvas.height) {
        this.lives--;
        if (this.lives === 0) {
          alert('Game Over!');
          document.location.reload();
        } else {
          // Reset the ball and paddle
          this.ball.x = this.canvas.width / 2;
          this.ball.y = this.canvas.height - 30;
          this.ball.dx = 5;
          this.ball.dy = -5;
          this.paddle.x = (this.canvas.width - this.paddle.width) / 2;
          this.isPlaying = false;
        }
      }
    }
    
    movePaddle() {
      // Keyboard movement
      if (this.rightPressed) {
        this.paddle.x += this.paddle.speed;
        if (this.paddle.x + this.paddle.width > this.canvas.width) {
          this.paddle.x = this.canvas.width - this.paddle.width;
        }
      } else if (this.leftPressed) {
        this.paddle.x -= this.paddle.speed;
        if (this.paddle.x < 0) {
          this.paddle.x = 0;
        }
      }
    }
    
    draw() {
      // Clear the canvas
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      
      // Draw all game elements
      this.drawBricks();
      this.drawBall();
      this.drawPaddle();
      this.drawScore();
      this.drawLives();
      this.drawStartMessage();
      
      // Update game physics
      this.collisionDetection();
      this.moveBall();
      this.movePaddle();
      
      // Request next animation frame
      requestAnimationFrame(() => this.draw());
    }
    
    start() {
      this.draw();
    }
  }
  
  // Initialize the game when the page loads
  window.onload = function() {
    // Create canvas element if it doesn't exist
    if (!document.getElementById('gameCanvas')) {
      const canvas = document.createElement('canvas');
      canvas.id = 'gameCanvas';
      document.body.appendChild(canvas);
      
      // Add some basic styling
      canvas.style.display = 'block';
      canvas.style.margin = '0 auto';
      canvas.style.background = '#eee';
      
      // Add touch-friendly meta tag
      const meta = document.createElement('meta');
      meta.name = 'viewport';
      meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
      document.head.appendChild(meta);
      
      // Add some basic page styling
      document.body.style.margin = '0';
      document.body.style.padding = '0';
      document.body.style.overflow = 'hidden';
    }
    
    // Create and start the game
    const game = new BrickBreaker('gameCanvas');
    game.start();
  };