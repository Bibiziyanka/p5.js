let cCanvas;

let video;
let bigVideo;
let divisionsX = 20;
let prevPixels = [];

function setup() {
  createCanvas(640, 480);
  cCanvas
  
  // high-res background video
  bigVideo = createCapture(VIDEO);
  bigVideo.size(width, height);
  bigVideo.hide();
  
  // low-res video for motion/pixel overlay
  video = createCapture(VIDEO);
  let gridSize = width / divisionsX;
  video.size(divisionsX, height / (width / divisionsX));
  video.hide();
}

function draw() {
  background(0);

  // draw the clear background video
  image(bigVideo, 0, 0, width, height);
  
  video.loadPixels();
  noStroke();

  if (prevPixels.length > 0) {
    for (let y = 0; y < video.height; y++) {
      for (let x = 0; x < video.width; x++) {
        let index = (x + y * video.width) * 4;
        let r = video.pixels[index + 0];
        let g = video.pixels[index + 1];
        let b = video.pixels[index + 2];
        let pr = prevPixels[index + 0];
        let pg = prevPixels[index + 1];
        let pb = prevPixels[index + 2];

        let distance = dist(r, g, b, pr, pg, pb);

        
        if (distance > 50) {
         fill(random(255), random(255), random(255), 150);
            let baseSize = ceil(width / video.width);
            let sizeCircle = baseSize * random(0.5, 1.5);
          
          circle(x * baseSize, y * baseSize, sizeCircle);
        }
      }
    }
  }

  // store current pixels for next frame
  prevPixels = [...video.pixels];
}
