$(function(){
    var $paragraph = $('p');
    var $mainTitle = $('#mainTitle');
    var $info = $('.info');
    var $hideBtn = $('#hideBtn');
    $hideBtn.on('click', function() {$paragraph.hide()})
    var $showBtn = $('#showBtn');
    $showBtn.on('click', function() {$paragraph.show()})
});